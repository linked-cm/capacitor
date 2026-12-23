import React from 'react';
import style from './SignInWithWhatsapp.module.css';
import { Button } from '@_linked/primitives/components/Button';
import { cl } from '@_linked/react/utils/ClassNames';
import { packageName } from '../package.js';
import { Server } from '@_linked/server-utils/utils/Server';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  REGEXP_ONLY_DIGITS,
} from '@_linked/primitives/components/InputOTP';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import libphone from 'google-libphonenumber';
import { useAuth } from '@_linked/auth/hooks/useAuth';
import { asset } from '@_linked/core/utils/LinkedFileStorage';
import { useTranslate } from '@tolgee/react';

const PhoneNumberUtil = libphone.PhoneNumberUtil;

interface SigninWithWhatsappButton
  extends Omit<React.ComponentProps<typeof Button>, 'onClick' | 'children'> {
  label?: string;
  onSuccess: (data: boolean) => void;
}

export const SigninWithWhatsappButton = ({
  label = 'Sign in with Whatsapp',
  className,
  onSuccess,
  ...buttonProps
}: SigninWithWhatsappButton) => {
  const phoneUtil = PhoneNumberUtil.getInstance();
  const isPhoneValid = (phoneNumber: string) => {
    try {
      return phoneUtil.isValidNumber(
        phoneUtil.parseAndKeepRawInput(phoneNumber)
      );
    } catch {
      return false;
    }
  };
  const [otpField, setOTPField] = React.useState(false);
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [phoneNumberField, setPhoneNumberField] = React.useState(false);
  const [isLoading, setLoading] = React.useState(false);
  const [showPhoneError, setShowPhoneError] = React.useState(false);
  const [sendError, setSendError] = React.useState(false);
  const [verifyError, setVerifyError] = React.useState(false);
  // Present only when the backend could not use a cookie-backed session (for
  // example, an iOS WebView calling the staging origin).
  const [otpChallenge, setOTPChallenge] = React.useState<string>();
  const isValid = isPhoneValid(phoneNumber);

  const auth = useAuth();
  const { t } = useTranslate();
  const prefix = 'signIn';
  const otpLabel = t(
    prefix + '.whatsappVerificationCode',
    'WhatsApp verification code'
  );

  const validateOTP = (phone: string, otp: string) => {
    if (!phone || !otp) return;
    setVerifyError(false);
    Server.call(
      packageName,
      'validateOTPWhatsapp',
      phone,
      otp,
      otpChallenge
    ).then((response) => {
      if (response && response.auth) {
        // A browser gets the tokens as httpOnly cookies the server already set; only a
        // native client (body transport) receives refreshToken. The expiry fields size the
        // refresh token in native storage to the server's record.
        auth.updateAuth({
          auth: response.auth,
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          refreshTokenExpiresIn: response.refreshTokenExpiresIn,
          refreshTokenExpiresAt: response.refreshTokenExpiresAt,
        });
        onSuccess(true);
      } else if (response?.error) {
        alert(response.error);
      } else {
        onSuccess(false);
      }
    }).catch(() => setVerifyError(true));
  };

  const sendWhatsappMessage = (phone: string) => {
    if (!isValid) {
      setShowPhoneError(true);
      return;
    }
    setShowPhoneError(false);
    setSendError(false);
    setLoading(true);
    Server.call(packageName, 'generateOTPWhatsapp', phone)
      .then((response) => {
        if (!response?.sent) {
          setSendError(true);
          return;
        }
        // Echo this opaque value with the entered code. It contains no plaintext
        // OTP and the server rejects modification, expiry, or another phone.
        setOTPChallenge(response.challenge);
        setOTPField(true);
      })
      .catch(() => {
        setSendError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      {!otpField && !phoneNumberField ? (
        <Button
          type="button"
          className={cl(style.root, className)}
          onClick={() => setPhoneNumberField(true)}
          variant="outline"
          {...buttonProps}
        >
          <img
            src={asset('/images/wa_icon.png')}
            alt=""
            className={style.WhatsappIcon}
          />
          {t(prefix + '.whatsapp', label)}
        </Button>
      ) : isLoading ? (
        <img
          src={asset('/images/loading.gif')}
          className={style.loading}
          alt="loading"
        />
      ) : phoneNumberField && !otpField ? (
        <div className={style.phoneStep}>
          <div className={style.phoneRow}>
            <PhoneInput
              className={style.phoneInput}
              defaultCountry="us"
              value={phoneNumber}
              onChange={(nextPhone) => setPhoneNumber(nextPhone)}
              inputProps={{
                placeholder: '+1 555 123 4567',
              }}
            />
            <button
              type="button"
              className={style.signButton}
              aria-label="Send code"
              onClick={() => sendWhatsappMessage(phoneNumber)}
            >
              <img src={asset('/images/signButton.png')} alt="" />
            </button>
          </div>
          {showPhoneError && !isValid ? (
            <div className={style.phoneError}>Phone is not valid</div>
          ) : null}
          {sendError && (
            <div className={style.phoneError} role="alert">
              Could not send the WhatsApp code. Please try again.
            </div>
          )}
        </div>
      ) : (
        <div className={style.otpStep}>
          <h3>Enter your OTP code</h3>
          <InputOTP
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-label={otpLabel}
            containerClassName={style.otpInput}
            onComplete={(otp) => validateOTP(phoneNumber, otp)}
          >
            <InputOTPGroup>
              {Array.from({ length: 6 }, (_, index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {verifyError && (
            <div className={style.phoneError} role="alert">
              Could not check the code. Please enter it again.
            </div>
          )}
        </div>
      )}
    </>
  );
};

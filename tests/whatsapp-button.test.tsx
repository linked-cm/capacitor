// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { SigninWithWhatsappButton } from '../src/components/SignInWithWhatsapp.js';

const { call, updateAuth } = vi.hoisted(() => ({
  call: vi.fn(),
  updateAuth: vi.fn(),
}));

vi.mock('@_linked/server-utils/utils/Server', () => ({ Server: { call } }));
vi.mock('@_linked/auth/hooks/useAuth', () => ({
  useAuth: () => ({ updateAuth }),
}));
vi.mock('@tolgee/react', () => ({
  useTranslate: () => ({ t: (_key: string, text: string) => text }),
}));
vi.mock('react-international-phone', () => ({
  PhoneInput: ({ onChange }: any) => (
    <input aria-label="phone" onChange={(e) => onChange(e.target.value)} />
  ),
}));
vi.mock('@_linked/primitives/components/Button', () => ({
  Button: ({ variant, ...props }: any) => <button {...props} />,
}));
vi.mock('@_linked/primitives/components/InputOTP', () => ({
  InputOTP: ({ onComplete }: any) => (
    <button onClick={() => onComplete('123456')}>enter code</button>
  ),
  InputOTPGroup: () => null,
  InputOTPSlot: () => null,
  REGEXP_ONLY_DIGITS: '',
}));

afterEach(cleanup);

it('shows an error when checking the code fails, and clears it on success', async () => {
  const onSuccess = vi.fn();
  call.mockResolvedValueOnce({ sent: true, challenge: 'c' });
  render(<SigninWithWhatsappButton onSuccess={onSuccess} />);
  fireEvent.click(screen.getByText('Sign in with Whatsapp'));
  fireEvent.change(screen.getByLabelText('phone'), {
    target: { value: '+31612345678' },
  });
  fireEvent.click(screen.getByLabelText('Send code'));
  const enterCode = await screen.findByText('enter code');

  call.mockRejectedValueOnce(new Error('Not authenticated: 401'));
  fireEvent.click(enterCode);
  expect((await screen.findByRole('alert')).textContent).toMatch(
    /Could not check the code/
  );
  expect(onSuccess).not.toHaveBeenCalled();

  call.mockResolvedValueOnce({ auth: { userAccount: { id: 'a' } } });
  fireEvent.click(enterCode);
  await vi.waitFor(() => expect(onSuccess).toHaveBeenCalledWith(true));
  expect(updateAuth).toHaveBeenCalledOnce();
  expect(screen.queryByRole('alert')).toBeNull();
});

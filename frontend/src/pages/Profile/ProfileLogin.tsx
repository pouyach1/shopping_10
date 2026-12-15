import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Plus,
  UserRound,
} from 'lucide-react';

import { isApiEnabled } from '../../config/api';
import { useProfileAuth } from '../../hooks/useProfileAuth';
import {
  DEMO_CUSTOMER,
  ProfileAuthError,
  PROFILE_AUTH_MESSAGES,
} from '../../services/profileAuth';

import styles from './ProfileLogin.module.css';

type FieldErrors = {
  firstName?: string;
  lastName?: string;
  identifier?: string;
  password?: string;
  confirmPassword?: string;
  form?: string;
};

type AuthMode = 'login' | 'signup';

export function ProfileLogin() {
  const { login, register } = useProfileAuth();
  const formId = useId();
  const loginIdentifierId = `${formId}-login-identifier`;
  const loginPasswordId = `${formId}-login-password`;
  const rememberId = `${formId}-remember`;
  const firstNameId = `${formId}-first-name`;
  const lastNameId = `${formId}-last-name`;
  const registerIdentifierId = `${formId}-register-identifier`;
  const registerPasswordId = `${formId}-register-password`;
  const confirmPasswordId = `${formId}-confirm-password`;

  const loginIdentifierRef = useRef<HTMLInputElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<AuthMode>('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [registerIdentifier, setRegisterIdentifier] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotHint, setShowForgotHint] = useState(false);
  const apiEnabled = isApiEnabled();

  useEffect(() => {
    if (mode === 'login') {
      loginIdentifierRef.current?.focus();
    } else {
      firstNameRef.current?.focus();
    }
  }, [mode]);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((current) => ({
      ...current,
      [field]: undefined,
      form: undefined,
    }));
  };

  const switchMode = () => {
    setErrors({});
    setShowForgotHint(false);
    setMode((current) => (current === 'login' ? 'signup' : 'login'));
  };

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: FieldErrors = {};
    if (!identifier.trim()) {
      nextErrors.identifier = PROFILE_AUTH_MESSAGES.empty_identifier;
    }
    if (!password) {
      nextErrors.password = PROFILE_AUTH_MESSAGES.empty_password;
    }

    setErrors(nextErrors);
    setShowForgotHint(false);
    if (nextErrors.identifier || nextErrors.password) return;

    setIsSubmitting(true);
    try {
      await login({ identifier, password, remember });
    } catch (error) {
      setErrors({
        form:
          error instanceof ProfileAuthError
            ? error.message
            : PROFILE_AUTH_MESSAGES.service_unavailable,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignupSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: FieldErrors = {};
    if (!firstName.trim()) {
      nextErrors.firstName = 'نام را وارد کنید.';
    } else if (firstName.trim().length < 2) {
      nextErrors.firstName = 'نام باید حداقل ۲ کاراکتر باشد.';
    } else if (firstName.trim().length > 80) {
      nextErrors.firstName = 'نام بیش از حد طولانی است.';
    }

    if (!lastName.trim()) {
      nextErrors.lastName = 'نام خانوادگی را وارد کنید.';
    } else if (lastName.trim().length < 2) {
      nextErrors.lastName = 'نام خانوادگی باید حداقل ۲ کاراکتر باشد.';
    } else if (lastName.trim().length > 80) {
      nextErrors.lastName = 'نام خانوادگی بیش از حد طولانی است.';
    }

    if (!registerIdentifier.trim()) {
      nextErrors.identifier = PROFILE_AUTH_MESSAGES.empty_identifier;
    }

    if (
      registerPassword.length < 8 ||
      registerPassword.length > 128 ||
      !/[A-Za-z\u0600-\u06FF]/.test(registerPassword) ||
      !/[0-9]/.test(registerPassword)
    ) {
      nextErrors.password = 'رمز عبور باید حداقل ۸ کاراکتر و شامل حرف و عدد باشد.';
    }

    if (confirmPassword !== registerPassword) {
      nextErrors.confirmPassword = 'تکرار رمز عبور با رمز اصلی یکسان نیست.';
    }

    if (!apiEnabled) {
      nextErrors.form = PROFILE_AUTH_MESSAGES.registration_unavailable;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const contact = registerIdentifier.trim();
    const contactField = contact.includes('@')
      ? { email: contact }
      : { phone: contact };

    setIsSubmitting(true);
    try {
      await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        password: registerPassword,
        ...contactField,
      });
    } catch (error) {
      setErrors({
        form:
          error instanceof ProfileAuthError
            ? error.message
            : PROFILE_AUTH_MESSAGES.service_unavailable,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.authScene}>
      <span className={`${styles.orb} ${styles.orbOne}`} aria-hidden="true" />
      <span className={`${styles.orb} ${styles.orbTwo}`} aria-hidden="true" />

      <div className={styles.sceneLabel}>
        <span>LUXORA</span>
        <span className={styles.sceneLabelLine} aria-hidden="true" />
        <span>MEMBER ACCESS</span>
      </div>

      <div className={styles.authWrapper}>
        <div
          className={`${styles.authCard} ${
            mode === 'signup' ? styles.authCardFlipped : ''
          }`}
          aria-busy={isSubmitting}
        >
          <section
            className={`${styles.formPanel} ${styles.loginPanel}`}
            aria-hidden={mode !== 'login'}
            inert={mode !== 'login'}
            aria-labelledby={`${formId}-login-heading`}
          >
            <div className={styles.brandMark} aria-hidden="true">
              <LockKeyhole size={21} strokeWidth={1.5} />
            </div>
            <header className={styles.panelHeader}>
              <span className={styles.panelEyebrow}>خوش آمدید</span>
              <h1
                id={`${formId}-login-heading`}
                className={styles.panelTitle}
              >
                ورود به حساب کاربری
              </h1>
              <p className={styles.panelSubtitle}>
                سفارش‌ها و انتخاب‌های محبوبتان را یک‌جا دنبال کنید.
              </p>
            </header>

            <form
              className={styles.form}
              onSubmit={handleLoginSubmit}
              noValidate
            >
              <div className={styles.field}>
                <label htmlFor={loginIdentifierId}>موبایل یا ایمیل</label>
                <div
                  className={styles.inputFrame}
                  data-invalid={Boolean(errors.identifier)}
                >
                  <input
                    ref={loginIdentifierRef}
                    id={loginIdentifierId}
                    name="identifier"
                    type="text"
                    inputMode="text"
                    autoComplete="username"
                    dir="ltr"
                    value={identifier}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.identifier)}
                    aria-describedby={
                      errors.identifier
                        ? `${loginIdentifierId}-error`
                        : undefined
                    }
                    placeholder="0912 123 4567"
                    onChange={(event) => {
                      setIdentifier(event.target.value);
                      clearError('identifier');
                    }}
                  />
                </div>
                {errors.identifier ? (
                  <p
                    id={`${loginIdentifierId}-error`}
                    className={styles.fieldError}
                    role="alert"
                  >
                    {errors.identifier}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor={loginPasswordId}>رمز عبور</label>
                <div
                  className={`${styles.inputFrame} ${styles.passwordFrame}`}
                  data-invalid={Boolean(errors.password)}
                >
                  <input
                    id={loginPasswordId}
                    name="password"
                    type={showLoginPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    dir="ltr"
                    value={password}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? `${loginPasswordId}-error` : undefined
                    }
                    placeholder="••••••••"
                    onChange={(event) => {
                      setPassword(event.target.value);
                      clearError('password');
                    }}
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowLoginPassword((visible) => !visible)}
                    aria-label={
                      showLoginPassword ? 'پنهان کردن رمز' : 'نمایش رمز'
                    }
                    aria-pressed={showLoginPassword}
                    disabled={isSubmitting}
                  >
                    {showLoginPassword ? (
                      <EyeOff size={17} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <Eye size={17} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password ? (
                  <p
                    id={`${loginPasswordId}-error`}
                    className={styles.fieldError}
                    role="alert"
                  >
                    {errors.password}
                  </p>
                ) : null}
              </div>

              <div className={styles.options}>
                <label htmlFor={rememberId} className={styles.remember}>
                  <input
                    id={rememberId}
                    type="checkbox"
                    checked={remember}
                    disabled={isSubmitting}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  <span>مرا به خاطر بسپار</span>
                </label>
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => setShowForgotHint((visible) => !visible)}
                >
                  فراموشی رمز
                </button>
              </div>

              {showForgotHint ? (
                <p className={styles.hint} role="status">
                  بازیابی رمز عبور هنوز فعال نشده است.
                </p>
              ) : null}
              {errors.form ? (
                <p className={styles.formError} role="alert">
                  {errors.form}
                </p>
              ) : null}

              <button
                type="submit"
                className={styles.primaryButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      className={styles.loadingIcon}
                      size={17}
                      aria-hidden="true"
                    />
                    در حال ورود...
                  </>
                ) : (
                  'ورود به حساب'
                )}
              </button>
            </form>

            <div className={styles.switchArea}>
              <span>هنوز عضو لوکسورا نیستید؟</span>
              <button
                type="button"
                className={styles.switchButton}
                onClick={switchMode}
                disabled={isSubmitting}
                aria-label="رفتن به فرم ثبت‌نام"
              >
                <Plus size={19} aria-hidden="true" />
              </button>
            </div>

            {!apiEnabled ? (
              <p className={styles.demoHint}>
                ورود آزمایشی:{' '}
                <span dir="ltr">{DEMO_CUSTOMER.identifierOptions[0]}</span>
                {' / '}
                <span dir="ltr">{DEMO_CUSTOMER.password}</span>
              </p>
            ) : null}
          </section>

          <section
            className={`${styles.formPanel} ${styles.signupPanel}`}
            aria-hidden={mode !== 'signup'}
            inert={mode !== 'signup'}
            aria-labelledby={`${formId}-signup-heading`}
          >
            <div className={styles.brandMark} aria-hidden="true">
              <UserRound size={21} strokeWidth={1.5} />
            </div>
            <header className={styles.panelHeader}>
              <span className={styles.panelEyebrow}>به جمع ما بپیوندید</span>
              <h1
                id={`${formId}-signup-heading`}
                className={styles.panelTitle}
              >
                ساخت حساب کاربری
              </h1>
              <p className={styles.panelSubtitle}>
                برای تجربه‌ای شخصی‌تر در لوکسورا ثبت‌نام کنید.
              </p>
            </header>

            <form
              className={`${styles.form} ${styles.signupForm}`}
              onSubmit={handleSignupSubmit}
              noValidate
            >
              <div className={styles.nameFields}>
                <div className={styles.field}>
                  <label htmlFor={firstNameId}>نام</label>
                  <div
                    className={styles.inputFrame}
                    data-invalid={Boolean(errors.firstName)}
                  >
                    <input
                      ref={firstNameRef}
                      id={firstNameId}
                      name="given-name"
                      autoComplete="given-name"
                      value={firstName}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={
                        errors.firstName ? `${firstNameId}-error` : undefined
                      }
                      placeholder="نام"
                      onChange={(event) => {
                        setFirstName(event.target.value);
                        clearError('firstName');
                      }}
                    />
                  </div>
                  {errors.firstName ? (
                    <p
                      id={`${firstNameId}-error`}
                      className={styles.fieldError}
                      role="alert"
                    >
                      {errors.firstName}
                    </p>
                  ) : null}
                </div>

                <div className={styles.field}>
                  <label htmlFor={lastNameId}>نام خانوادگی</label>
                  <div
                    className={styles.inputFrame}
                    data-invalid={Boolean(errors.lastName)}
                  >
                    <input
                      id={lastNameId}
                      name="family-name"
                      autoComplete="family-name"
                      value={lastName}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={
                        errors.lastName ? `${lastNameId}-error` : undefined
                      }
                      placeholder="نام خانوادگی"
                      onChange={(event) => {
                        setLastName(event.target.value);
                        clearError('lastName');
                      }}
                    />
                  </div>
                  {errors.lastName ? (
                    <p
                      id={`${lastNameId}-error`}
                      className={styles.fieldError}
                      role="alert"
                    >
                      {errors.lastName}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor={registerIdentifierId}>موبایل یا ایمیل</label>
                <div
                  className={styles.inputFrame}
                  data-invalid={Boolean(errors.identifier)}
                >
                  <input
                    id={registerIdentifierId}
                    name="identifier"
                    type="text"
                    inputMode="text"
                    autoComplete="username"
                    dir="ltr"
                    value={registerIdentifier}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.identifier)}
                    aria-describedby={
                      errors.identifier
                        ? `${registerIdentifierId}-error`
                        : undefined
                    }
                    placeholder="0912 123 4567"
                    onChange={(event) => {
                      setRegisterIdentifier(event.target.value);
                      clearError('identifier');
                    }}
                  />
                </div>
                {errors.identifier ? (
                  <p
                    id={`${registerIdentifierId}-error`}
                    className={styles.fieldError}
                    role="alert"
                  >
                    {errors.identifier}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor={registerPasswordId}>رمز عبور</label>
                <div
                  className={`${styles.inputFrame} ${styles.passwordFrame}`}
                  data-invalid={Boolean(errors.password)}
                >
                  <input
                    id={registerPasswordId}
                    name="new-password"
                    type={showRegisterPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    dir="ltr"
                    value={registerPassword}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password
                        ? `${registerPasswordId}-error`
                        : undefined
                    }
                    placeholder="حداقل ۸ کاراکتر"
                    onChange={(event) => {
                      setRegisterPassword(event.target.value);
                      clearError('password');
                    }}
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() =>
                      setShowRegisterPassword((visible) => !visible)
                    }
                    aria-label={
                      showRegisterPassword ? 'پنهان کردن رمز' : 'نمایش رمز'
                    }
                    aria-pressed={showRegisterPassword}
                    disabled={isSubmitting}
                  >
                    {showRegisterPassword ? (
                      <EyeOff size={17} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <Eye size={17} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password ? (
                  <p
                    id={`${registerPasswordId}-error`}
                    className={styles.fieldError}
                    role="alert"
                  >
                    {errors.password}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor={confirmPasswordId}>تکرار رمز عبور</label>
                <div
                  className={styles.inputFrame}
                  data-invalid={Boolean(errors.confirmPassword)}
                >
                  <input
                    id={confirmPasswordId}
                    name="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    dir="ltr"
                    value={confirmPassword}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword
                        ? `${confirmPasswordId}-error`
                        : undefined
                    }
                    placeholder="رمز عبور را دوباره وارد کنید"
                    onChange={(event) => {
                      setConfirmPassword(event.target.value);
                      clearError('confirmPassword');
                    }}
                  />
                </div>
                {errors.confirmPassword ? (
                  <p
                    id={`${confirmPasswordId}-error`}
                    className={styles.fieldError}
                    role="alert"
                  >
                    {errors.confirmPassword}
                  </p>
                ) : null}
              </div>

              {!apiEnabled ? (
                <p className={styles.hint} role="status">
                  برای ساخت حساب، ابتدا اتصال سرویس فروشگاه را فعال کنید.
                </p>
              ) : null}
              {errors.form ? (
                <p className={styles.formError} role="alert">
                  {errors.form}
                </p>
              ) : null}

              <button
                type="submit"
                className={styles.primaryButton}
                disabled={isSubmitting || !apiEnabled}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      className={styles.loadingIcon}
                      size={17}
                      aria-hidden="true"
                    />
                    در حال ساخت حساب...
                  </>
                ) : (
                  'ساخت حساب'
                )}
              </button>
            </form>

            <div className={styles.switchArea}>
              <span>از قبل حساب دارید؟</span>
              <button
                type="button"
                className={`${styles.switchButton} ${styles.switchBack}`}
                onClick={switchMode}
                disabled={isSubmitting}
                aria-label="بازگشت به فرم ورود"
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

import AuthForm from '../../components/authForm'

export default function ForgotPasswordPage() {
  return (
    <AuthForm
      title="Reset your password"
      button='Submit'
    >
      <input name="email" type="email" autoComplete="email" />
    </AuthForm>
  )
}

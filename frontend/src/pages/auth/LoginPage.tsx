import AuthForm from '../../components/authForm'

export default function LoginPage() {
  return (
    <AuthForm
      title="Log in"
      button='Login'
    >
      <div>
        <label htmlFor="">Email</label>
        <input type="text" className='border py-2 px-4 outline-none rounded-md w-full' />
      </div>
      <div>
        <label htmlFor="">Password</label>
        <input type="text"  className='border py-2 px-4 outline-none rounded-md w-full' />
      </div>
    </AuthForm>
  )
}

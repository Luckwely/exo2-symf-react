import AuthForm from '../../components/authForm'

export default function RegisterPage() {
  return (
    <AuthForm
      title="Create an account"
      button='Register'
    >
      <div>
        <label htmlFor="">User name</label>
        <input type="text" className='border py-2 px-4 outline-none rounded-md w-full' />
      </div>
      <div>
        <label htmlFor="">Email</label>
        <input type="text" className='border py-2 px-4 outline-none rounded-md w-full' />
      </div>
      <div>
        <label htmlFor="">Password</label>
        <input type="text" className='border py-2 px-4 outline-none rounded-md w-full' />
      </div>
      <div>
        <label htmlFor="">Confirm password</label>
        <input type="text" className='border py-2 px-4 outline-none rounded-md w-full' />
      </div>
    </AuthForm>
  )
}

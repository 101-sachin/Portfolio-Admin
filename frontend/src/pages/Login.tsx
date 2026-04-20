import { LuUser } from "react-icons/lu";
import { LuLockKeyhole } from "react-icons/lu";
import { useAuth } from '../context/AuthContext';
const Login = () => {
  const { login } = useAuth();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const username = (e.target as HTMLFormElement).username.value;
    const password = (e.target as HTMLFormElement).password.value;
    login(username, password);
  }
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <div className="p-8 w-full max-w-[400px] shadow-[-1px_0_13px_2px_rgba(0,0,0,0.05)] bg-white rounded-lg">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
          <h2 className="text-[24px] font-bold text-center text-[#424e79]">Login</h2>
          <p className="text-[18px] text-center text-[#728096]">Login to access your dashboard</p>
          </div>
          <div className="flex items-center border border-[#eff0f6] rounded-md">
            <div className="bg-[#E8EBF2] px-3 py-2">
            <LuUser className="text-[#424e79] size-6" />
            </div>
            <input type="text" placeholder="Username" name="username" required className="p-2 w-full focus:outline-none" />
          </div>
          <div className="flex items-center border border-[#eff0f6] rounded-md">
            <div className="bg-[#E8EBF2] px-3 py-2">
            <LuLockKeyhole className="text-[#424e79] size-6" />
            </div>
            <input type="password" placeholder="Password" name="password" required className="p-2 w-full focus:outline-none" />
          </div>
          <button type="submit" className="p-2 bg-[#4454c3] text-white cursor-pointer rounded-lg hover:bg-[#3c48a1]">Login</button>
        </form>
      </div>
    </div>
  )
}


export default Login
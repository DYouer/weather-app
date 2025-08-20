import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Register = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");
	const { signUp } = useAuth();
	const navigate = useNavigate();

	const handleSubmit = async e => {
		e.preventDefault();
		setLoading(true);
		setError("");
		setMessage("");

		// 验证密码
		if (password !== confirmPassword) {
			setError("两次输入的密码不一致");
			setLoading(false);
			return;
		}

		if (password.length < 6) {
			setError("密码长度至少为6位");
			setLoading(false);
			return;
		}

		const { data, error } = await signUp(email, password);

		if (error) {
			setError(error.message);
		} else {
			setMessage("注册成功！请检查您的邮箱以验证账户。");
			// 可以选择自动跳转到登录页面
			window.setTimeout(() => {
				navigate("/login");
			}, 3000);
		}

		setLoading(false);
	};

	return (
		<div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-blue-600'>
			<div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md'>
				<h2 className='text-2xl font-bold text-center text-gray-800 mb-6'>
					注册天气预报账户
				</h2>

				{error && (
					<div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4'>
						{error}
					</div>
				)}

				{message && (
					<div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4'>
						{message}
					</div>
				)}

				<form onSubmit={handleSubmit} className='space-y-4'>
					<div>
						<label
							htmlFor='email'
							className='block text-sm font-medium text-gray-700 mb-1'
						>
							邮箱
						</label>
						<input
							type='email'
							id='email'
							value={email}
							onChange={e => setEmail(e.target.value)}
							required
							className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
							placeholder='请输入邮箱'
						/>
					</div>

					<div>
						<label
							htmlFor='password'
							className='block text-sm font-medium text-gray-700 mb-1'
						>
							密码
						</label>
						<input
							type='password'
							id='password'
							value={password}
							onChange={e => setPassword(e.target.value)}
							required
							className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
							placeholder='请输入密码（至少6位）'
						/>
					</div>

					<div>
						<label
							htmlFor='confirmPassword'
							className='block text-sm font-medium text-gray-700 mb-1'
						>
							确认密码
						</label>
						<input
							type='password'
							id='confirmPassword'
							value={confirmPassword}
							onChange={e => setConfirmPassword(e.target.value)}
							required
							className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
							placeholder='请再次输入密码'
						/>
					</div>

					<button
						type='submit'
						disabled={loading}
						className='w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed'
					>
						{loading ? "注册中..." : "注册"}
					</button>
				</form>

				<p className='text-center text-sm text-gray-600 mt-4'>
					已有账号？
					<Link
						to='/login'
						className='text-green-600 hover:text-green-800 ml-1'
					>
						立即登录
					</Link>
				</p>
			</div>
		</div>
	);
};

export default Register;

import React, { useState, useEffect } from "react";
import {
	BrowserRouter as Router,
	Routes,
	Route,
	Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./components/Login";
import Register from "./components/Register";
import Button from "./components/Button";
import CurrentWeather from "./components/CurrentWeather";
import Modal from "./components/Modal";
import WeatherForecast from "./components/WeatherForecast";
import Layout from "./components/Layout";
import TimeSelector from "./components/TimeSelector";
import Navigation from "./components/Navigation";
import { useSelectedHour } from "./hooks/useSelectedHour";


// 天气应用主组件
const WeatherApp = () => {
	const [showModal, setShowModal] = useState(false);
	const [cityID, setCityID] = useState(null);
	const [shouldRenderToday, setShouldRenderToday] = useState(true);

	// 使用自定义Hook管理selectedHour状态和云端同步
	const {
		selectedHour,
		updateSelectedHour,
		isLoading,
		error,
		isCloudSyncEnabled,
	} = useSelectedHour();

	// 处理城市ID变化
	const handleCityIDChange = newCityID => {
		console.log("城市ID已更新:", newCityID);
		setCityID(newCityID);
	};

	const handleButtonClick = () => {
		setShowModal(true);
	};

	const handleModalClose = () => {
		setShowModal(false);
	};

	const handleTimeSubmit = times => {
		updateSelectedHour(times);
	};

	return (
		<Layout>
			{/* <Navigation /> */}
			<div className='flex flex-col gap-20   '>
				<CurrentWeather onCityIDChange={handleCityIDChange} />

				<Button onClick={handleButtonClick}>
					{/* 这种方式使用svg可以改变颜色,前提是svg中的stroke属性为currentColor */}
					<svg className='w-6 h-6' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
						<circle cx='12' cy='12' r='9' stroke='currentColor' strokeWidth='2'/>
						<path d='M12 8V12L14.75 14.75' stroke='currentColor' strokeWidth='2'/>
					</svg>
					<span className='text-xl font-medium'>设置时间点</span>
				</Button>
				{/* <div className='absolute -left-[80px] -top-[100px] w-[560px] h-[560px] rounded-full border border-neutral-300'></div> */}
			</div>

			<div className='flex flex-col gap-20 bg-neutral-50 px-20 pt-12 w-full  pb-20'>
				<WeatherForecast
					day={"今天"}
					time={selectedHour}
					shouldRenderToday={shouldRenderToday}
					setShouldRenderToday={setShouldRenderToday}
					cityID={cityID}
				/>
				<WeatherForecast
					day={"明天"}
					time={selectedHour}
					shouldRenderToday={shouldRenderToday}
					cityID={cityID}
				/>
				<WeatherForecast
					day={"后天"}
					time={selectedHour}
					shouldRenderToday={shouldRenderToday}
					cityID={cityID}
				/>
			</div>
			<Modal isOpen={showModal} onClose={handleModalClose}>
				<TimeSelector
					onSubmit={handleTimeSubmit}
					onClose={handleModalClose}
					currentSelectedTimes={selectedHour}
				/>
			</Modal>
		</Layout>
	);
};

// 主App组件，包含路由和认证
function App() {
	return (
		<AuthProvider>
			<Router>
				<Routes>
					<Route path='/login' element={<Login />} />
					<Route path='/register' element={<Register />} />
					<Route
						path='/'
						element={
							<ProtectedRoute>
								<WeatherApp />
							</ProtectedRoute>
						}
					/>
					<Route path='*' element={<Navigate to='/' replace />} />
				</Routes>
			</Router>
		</AuthProvider>
	);
}

export default App;

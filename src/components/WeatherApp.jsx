import React, { useEffect, useState } from "react";

const API_KEY = "d19a249b9077701a0d339572227cd282";
const CITY_NAME = "Beijing";
const AMAP_KEY = "c147374464d43c7088dad8b73d081c1f";

function getWeatherIcon(icon) {
	return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

export default function WeatherApp() {
	const [weather, setWeather] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [cityZh, setCityZh] = useState("");

	useEffect(function () {
		async function fetchWeather() {
			setLoading(true);
			setError(null);
			try {
				// 获取天气数据
				const res = await fetch(
					`https://api.openweathermap.org/data/2.5/weather?q=${CITY_NAME}&appid=${API_KEY}&units=metric&lang=zh_cn`
				);
				const data = await res.json();
				if (data.cod !== 200) throw new Error(data.message);

				// 获取紫外线指数
				const { lon, lat } = data.coord;
				const uvRes = await fetch(
					`https://api.openweathermap.org/data/2.5/uvi?appid=${API_KEY}&lat=${lat}&lon=${lon}`
				);
				const uvData = await uvRes.json();

				// 获取中文城市名（高德逆地理编码）
				const amapRes = await fetch(
					`https://restapi.amap.com/v3/geocode/regeo?key=${AMAP_KEY}&location=${lon},${lat}&output=JSON`
				);
				const amapData = await amapRes.json();
				console.log(amapData);
				const cityNameZh =
					amapData?.regeocode?.addressComponent?.city ||
					amapData?.regeocode?.addressComponent?.province ||
					"未知";
				setCityZh(cityNameZh);

				setWeather({ ...data, uv: uvData.value });
			} catch (e) {
				setError(e.message);
			} finally {
				setLoading(false);
			}
		}
		fetchWeather();
	}, []);

	if (loading)
		return (
			<div className='flex items-center justify-center h-screen text-xl'>
				加载中...
			</div>
		);
	if (error)
		return (
			<div className='flex items-center justify-center h-screen text-red-500'>
				错误: {error}
			</div>
		);

	return (
		<div className='min-h-screen flex flex-col items-center justify-center bg-blue-100'>
			<div className='bg-white rounded-xl shadow-lg p-8 w-80'>
				<h1 className='text-2xl font-bold mb-2 text-center'>
					{cityZh} 天气
				</h1>
				<div className='flex flex-col items-center mb-4'>
					<img
						src={getWeatherIcon(weather.weather[0].icon)}
						alt={weather.weather[0].description}
					/>
					<div className='text-lg font-semibold'>
						{weather.weather[0].description}
					</div>
				</div>
				<div className='text-5xl font-bold text-center mb-2'>
					{Math.round(weather.main.temp)}°C
				</div>
				<div className='flex justify-between mb-2'>
					<span>最高: {Math.round(weather.main.temp_max)}°C</span>
					<span>最低: {Math.round(weather.main.temp_min)}°C</span>
				</div>
				<div className='mb-2'>风力: {weather.wind.speed} m/s</div>
				<div className='mb-2'>紫外线指数: {weather.uv}</div>
			</div>
		</div>
	);
}

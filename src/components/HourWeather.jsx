import React, { useEffect, useState } from "react";

// 从环境变量中读取API配置
const API_KEY = import.meta.env.VITE_API_KEY;
const HOST_URL = import.meta.env.VITE_HOST_URL;
export default function HourWeather({ date, time, cityID }) {
	const [weatherData, setWeatherData] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);
	const [shouldRender, setShouldRender] = useState(true);

	useEffect(() => {
		if (!cityID) return;
		async function fetchHourlyWeather() {
			setIsLoading(true);
			setError(null);

			try {
				// 获取72小时天气预报
				const res72h = await fetch(
					`${HOST_URL}/v7/weather/72h?location=${cityID}&key=${API_KEY}`
				);
				const data72h = await res72h.json();
				// console.log(data72h);

				if (data72h.code !== "200") throw new Error(data72h.message);

				// 获取空气质量
				const resAir = await fetch(
					`${HOST_URL}/v7/air/5d?location=${cityID}&key=${API_KEY}`
				);
				const dataAir = await resAir.json();
				if (dataAir.code !== "200") throw new Error(dataAir.message);

				// 检查是否应该渲染此组件
				const shouldDisplay = checkShouldDisplay(date, time);
				if (!shouldDisplay) {
					setShouldRender(false);
					return;
				}

				// 根据日期和时间筛选数据
				const hourlyData = findHourlyData(data72h.hourly, date, time);

				const airData = findAirData(dataAir.daily, date);

				if (hourlyData && airData) {
					const newWeatherData = {
						temp: hourlyData.temp,
						pop: hourlyData.pop,
						weather: hourlyData.text,
						humidity: hourlyData.humidity,
						windScale: hourlyData.windScale,
						air: airData.category,
						airValue: airData.aqi,
					};
					setWeatherData(newWeatherData);
				} else {
					throw new Error("未找到指定时间的天气数据");
				}
			} catch (e) {
				setError(e.message);
			} finally {
				setIsLoading(false);
			}
		}

		// 检查是否应该显示此时间点的数据
		function checkShouldDisplay(date, targetTime) {
			// 只对"今天"的数据进行检查
			if (date !== "今天") return true;

			const now = new Date();
			const currentHour = now.getHours();
			const currentMinute = now.getMinutes();

			// 解析目标时间
			const [targetHour, targetMinute] = targetTime
				.split(":")
				.map(num => parseInt(num));

			// 如果当前时间已经超过目标时间，则不显示
			if (
				currentHour > targetHour ||
				(currentHour === targetHour && currentMinute > targetMinute)
			) {
				return false;
			}

			return true;
		}

		// 根据日期和时间查找对应的小时天气数据
		function findHourlyData(hourlyList, date, targetTime) {
			// 将日期转换为日期对象
			const today = new Date();
			const targetDate = new Date(today);

			if (date === "今天") {
				// 使用今天的日期
			} else if (date === "明天") {
				targetDate.setDate(today.getDate() + 1);
			} else if (date === "后天") {
				targetDate.setDate(today.getDate() + 2);
			}

			// 获取目标小时
			const hour = parseInt(targetTime.split(":")[0]);

			// 查找最接近的时间点
			let closestItem = null;
			// let minTimeDiff = Infinity;

			hourlyList.forEach(item => {
				const itemDate = new Date(item.fxTime);
				const itemHour = itemDate.getHours();
				const itemDay = itemDate.getDate();
				const targetDay = targetDate.getDate();

				// 检查日期是否匹配
				const isSameDay = itemDay === targetDay;

				// 如果日期匹配，则检查小时是否最接近
				if (isSameDay && itemHour === hour) {
					// minTimeDiff = Math.abs(itemHour - hour);
					closestItem = item;
				}
			});

			return closestItem;
		}

		// 根据日期查找对应的空气质量数据
		function findAirData(dailyList, date) {
			// 将日期转换为索引
			let dateIndex = 0;
			if (date === "明天") {
				dateIndex = 1;
			} else if (date === "后天") {
				dateIndex = 2;
			}

			// 确保索引在有效范围内
			if (dateIndex < dailyList.length) {
				return dailyList[dateIndex];
			}

			// 如果找不到对应日期的数据，返回第一天的数据
			return dailyList[0];
		}

		fetchHourlyWeather();
	}, [date, time, cityID]);

	// 如果不应该渲染此组件，则返回null
	if (!shouldRender) {
		return null;
	}

	if (isLoading) {
		return <div className='flex justify-center'>加载中...</div>;
	}

	if (error) {
		return (
			<div className='flex justify-center text-red-500'>
				错误: {error}
			</div>
		);
	}

	if (!weatherData) {
		return <div className='flex justify-center'>无可用数据</div>;
	}

	return (
		<div className='flex flex-row w-full'>
			<div className='basis-[160px] flex-grow-[3]'>
				<p className='text-[40px] leading-[48px] font-bold'>{time}</p>
			</div>

			<div className='flex flex-row flex-grow-[1] justify-between basis-[320px]'>
				<div className='flex flex-col grow-1 gap-[28px] w-[160px]'>
					<p className='text-[72px] leading-[64px] font-bold'>
						{weatherData.temp}°
					</p>
					<p className='text-base font-medium'>
						{weatherData.weather}
					</p>
				</div>
				<ul className='flex flex-col gap-[12px] text-sm leading-[20px] items-end w-[160px]'>
					<li>降雨概率: {`${weatherData.pop}%`}</li>
					<li>
						空气质量: {weatherData.air} ({weatherData.airValue})
					</li>
					<li>湿度: {weatherData.humidity}%</li>
					<li>风力: {weatherData.windScale}级</li>
				</ul>
			</div>
		</div>
	);
}

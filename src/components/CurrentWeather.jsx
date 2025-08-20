import React, { useEffect, useState } from "react";
import Navigation from "./Navigation";

// 从环境变量中读取API配置
const API_KEY = import.meta.env.VITE_API_KEY;
const HOST_URL = import.meta.env.VITE_HOST_URL;
const DEFAULT_CITY_ID = import.meta.env.VITE_DEFAULT_CITY_ID; // 北京的城市ID

function CurrentWeather({ onCityIDChange }) {
	const [weatherInfo, setWeatherInfo] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);
	const [location, setLocation] = useState("");
	const [cityID, setCityID] = useState(null);
	const [cityName, setCityName] = useState("北京市");

	// console.log(navigator.geolocation);

	useEffect(() => {
		if (
			typeof window !== "undefined" &&
			window.navigator &&
			window.navigator.geolocation
		) {
			// 安全使用 navigator.geolocation
			window.navigator.geolocation.getCurrentPosition(
				pos => {
					const newLocation = {
						lat: pos.coords.latitude.toFixed(2),
						lng: pos.coords.longitude.toFixed(2),
					};
					setLocation(newLocation);
					// 获取到位置后立即获取城市ID
					fetchCityId(newLocation.lng, newLocation.lat);
				},
				err => {
					console.log(err);
					// 定位失败时使用默认城市ID
					setCityID(DEFAULT_CITY_ID); // 默认使用北京
					if (onCityIDChange) onCityIDChange(DEFAULT_CITY_ID);
				},
				{ enableHighAccuracy: true, timeout: 10000 }
			);
		} else {
			// 如果不支持地理定位，使用默认城市ID
			setCityID(DEFAULT_CITY_ID); // 默认使用北京
			if (onCityIDChange) onCityIDChange(DEFAULT_CITY_ID);
		}

		async function fetchCityId(lng, lat) {
			if (!lng || !lat) return;

			try {
				const res = await fetch(
					`${HOST_URL}/geo/v2/city/lookup?location=${lng},${lat}&key=${API_KEY}`
				);
				const data = await res.json();
				if (
					data.code === "200" &&
					data.location &&
					data.location.length
				) {
					const newCityID = data.location[0].id;
					setCityID(newCityID);
					if (onCityIDChange) onCityIDChange(newCityID);
					// 设置城市名称
					const city = data.location[0];
					// console.log(city);
					const cityNameStr =
						city.adm2 === city.name
							? `${city.name}`
							: `${city.adm2} ${city.name}`;
					setCityName(cityNameStr);
				} else {
					// console.log("未找到城市，使用默认城市ID");
					setCityID(DEFAULT_CITY_ID); // 默认使用北京
					setCityName("北京市");
					if (onCityIDChange) onCityIDChange(DEFAULT_CITY_ID);
				}
			} catch (e) {
				console.log("获取城市ID失败：", e);
				setCityID(DEFAULT_CITY_ID); // 出错时使用默认城市ID
				setCityName("北京市");
				if (onCityIDChange) onCityIDChange(DEFAULT_CITY_ID);
			}
		}
	}, []);

	useEffect(
		function () {
			async function fetchWeather() {
				// 如果cityID为空，等待cityID设置后再获取天气
				if (!cityID) return;

				setIsLoading(true);
				setError(null);
				try {
					const resNow = await fetch(
						`${HOST_URL}/v7/weather/now?location=${cityID}&key=${API_KEY}`
					);
					const dataNow = await resNow.json();
					if (dataNow.code !== "200")
						throw new Error(dataNow.message);

					const resDaily = await fetch(
						`${HOST_URL}/v7/weather/3d?location=${cityID}&key=${API_KEY}`
					);
					const dataDaily = await resDaily.json();
					if (dataDaily.code !== "200")
						throw new Error(dataDaily.message);

					const resUV = await fetch(
						`${HOST_URL}/v7/indices/1d?type=5&location=${cityID}&key=${API_KEY}`
					);
					const dataUV = await resUV.json();
					if (dataUV.code !== "200") throw new Error(dataUV.message);

					const resAir = await fetch(
						`${HOST_URL}/v7/air/now?location=${cityID}&key=${API_KEY}`
					);
					const dataAir = await resAir.json();
					// console.log(dataAir);
					if (dataAir.code !== "200")
						throw new Error(dataAir.message);

					setWeatherInfo({
						temp: dataNow.now.temp,
						tempMin: dataDaily.daily[0].tempMin,
						tempMax: dataDaily.daily[0].tempMax,
						weather: dataNow.now.text,
						humidity: dataNow.now.humidity,
						windScale: dataNow.now.windScale,
						UV: dataUV.daily[0].category,
						air: {
							category: dataAir.now.category,
							aqi: dataAir.now.aqi,
						},
					});
				} catch (e) {
					console.error("获取天气信息失败：", e);
					setError(e.message);
				} finally {
					setIsLoading(false);
				}
			}
			fetchWeather();
		},
		[cityID] // 添加cityID作为依赖项，当cityID变化时重新获取天气
	);

	return (
		<>
			{isLoading ? (
				<div>加载中...</div>
			) : (
				<div className='flex flex-col gap-4 items-start '>
					<Navigation cityName={cityName} />
					<div className='flex flex-col gap-20'>
						<div className='flex flex-col gap-2'>
							<h1 className='text-[160px] leading-[200px] font-extrabold'>
								{`${weatherInfo.temp}°`}
							</h1>
							<p className='text-2xl font-light'>
								{`${weatherInfo.tempMin}° / ${weatherInfo.tempMax}°`}
							</p>
							<p className='text-2xl font-bold mt-4'>
								{weatherInfo.weather}
							</p>
						</div>
						{/* 使用天气数据map渲染 */}
						<ul className='flex flex-col  gap-8 '>
							<li className='flex flex-col gap-2'>
								<p className='text-xl font-medium'>
									{`${weatherInfo.air.category}`}&nbsp;&nbsp;
									{`(${weatherInfo.air.aqi})`}
								</p>
								<p className='text-base font-light'>空气质量</p>
							</li>
							<li className='flex flex-col gap-2'>
								<p className='text-xl font-medium'>
									{`${weatherInfo.humidity}%`}
								</p>
								<p className='text-base font-light'>湿度</p>
							</li>
							<li className='flex flex-col gap-2'>
								<p className='text-xl font-medium'>
									{`${weatherInfo.windScale}级`}
								</p>
								<p className='text-base font-light'>风力</p>
							</li>
							<li className='flex flex-col gap-2'>
								<p className='text-xl font-medium'>
									{weatherInfo.UV}
								</p>
								<p className='text-base font-light'>紫外线</p>
							</li>
						</ul>
					</div>
				</div>
			)}
		</>
	);
}

export default CurrentWeather;

import React, { useState, useEffect } from "react";
import HourWeather from "./HourWeather";

function WeatherForecast({
	day,
	shouldRenderToday,
	setShouldRenderToday,
	cityID,
	time,
}) {
	useEffect(() => {
		// 检查是否应该渲染今天的数据
		if (day === "今天" && time && time.length > 0) {
			const now = new Date();
			const currentHour = now.getHours();
			const currentMinute = now.getMinutes();

			// 获取selectedHour数组中的最大时间值
			const maxHour = Math.max(
				...time.map(t => parseInt(t.split(":")[0]))
			);

			// 如果当前时间已经超过最大时间点，则不显示今天的数据
			if (
				currentHour > maxHour ||
				(currentHour === maxHour && currentMinute > 0)
			) {
				setShouldRenderToday(false);
			} else {
				// 如果当前时间还没有超过最大时间点，则显示今天的数据
				setShouldRenderToday(true);
			}
		}
	}, [day, setShouldRenderToday, time]);
	// 将day转换为日期字符串
	const getDateString = () => {
		const today = new Date();
		const targetDate = new Date(today);

		if (day === "今天") {
			// 使用今天的日期
		} else if (day === "明天") {
			targetDate.setDate(today.getDate() + 1);
		} else if (day === "后天") {
			targetDate.setDate(today.getDate() + 2);
		}

		// 格式化为 MM-DD 格式
		const month = (targetDate.getMonth() + 1).toString().padStart(2, "0");
		const date = targetDate.getDate().toString().padStart(2, "0");
		return `${month}-${date}`;
	};

	const dateString = getDateString();

	// 如果是今天且所有时间点都已过去，则不渲染
	if (day === "今天" && !shouldRenderToday) {
		return null;
	}
	if (day === "后天" && shouldRenderToday) {
		return null;
	}

	return (
		<div className='flex flex-col gap-16 w-full '>
			<p className='text-xl leading-[24px] font-medium border-b border-neutral-300 pb-6'>
				{day} ({dateString})
			</p>
			<div className='flex flex-col gap-20'>
				{time &&
					time.map((timePoint, index) => (
						<HourWeather
							key={`${day}-${timePoint}`}
							date={day}
							time={timePoint}
							cityID={cityID}
						/>
					))}
			</div>
		</div>
	);
}

export default WeatherForecast;

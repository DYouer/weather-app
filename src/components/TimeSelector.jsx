import React, { useState } from "react";

function TimeSelector({ onSubmit, onClose, currentSelectedTimes = ["06:00", "21:00"] }) {
	// 生成24小时的时间选项
	const timeOptions = Array.from({ length: 24 }, (_, i) => {
		const hour = i.toString().padStart(2, "0");
		return `${hour}:00`;
	});

	const [selectedTimes, setSelectedTimes] = useState(currentSelectedTimes);

	const handleTimeToggle = time => {
		setSelectedTimes(prev => {
			if (prev.includes(time)) {
				// 如果已选中，则取消选择
				return prev.filter(t => t !== time);
			} else {
				// 如果未选中，则添加选择
				return [...prev, time].sort();
			}
		});
	};

	const handleSubmit = () => {
		onSubmit(selectedTimes);
		onClose();
	};

	return (
		<div className="flex flex-col gap-6">
			<h2 id="modal-title" className="text-2xl font-bold text-center">
				选择时间点
			</h2>
			
			<div className="grid grid-cols-6 gap-3">
				{timeOptions.map(time => (
					<button
						key={time}
						type="button"
						className={`
							px-3 py-2 rounded-lg border-2 transition-all duration-200
							${selectedTimes.includes(time)
								? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
								: 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
							}
						`}
						onClick={() => handleTimeToggle(time)}
					>
						{time}
					</button>
				))}
			</div>

			<div className="text-sm text-gray-600 text-center">
				已选择 {selectedTimes.length} 个时间点: {selectedTimes.join(", ")}
			</div>

			<div className="flex gap-3 justify-end">
				<button
					type="button"
					className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
					onClick={onClose}
				>
					取消
				</button>
				<button
					type="button"
					className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
					onClick={handleSubmit}
					disabled={selectedTimes.length === 0}
				>
					确定
				</button>
			</div>
		</div>
	);
}

export default TimeSelector;
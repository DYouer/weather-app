import React, { useEffect } from "react";

function Modal({ isOpen, onClose, children }) {
	useEffect(() => {
		const handleEscape = e => {
			if (e.key === "Escape") {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleEscape);
			document.body.style.overflow = "hidden";
		}

		return () => {
			document.removeEventListener("keydown", handleEscape);
			document.body.style.overflow = "unset";
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<div
			className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
			role='dialog'
			aria-modal='true'
			aria-labelledby='modal-title'
		>
			<button
				className='absolute inset-0 w-full h-full'
				onClick={onClose}
				aria-label='关闭弹窗'
			/>
			<div
				className='bg-white rounded-lg p-8 min-w-[400px] min-h-[300px] relative z-10'
				role='document'
			>
				{children}
			</div>
		</div>
	);
}

export default Modal;

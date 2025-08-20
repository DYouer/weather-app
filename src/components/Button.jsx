import React from "react";

function Button({ children, onClick }) {
	return (
		<button
			className='w-full p-4 outline outline-1 outline-offset-[-1px] outline-black inline-flex justify-center
			items-center gap-3 transition-all duration-300 ease-in-out hover:bg-black hover:text-white hover:[&>*]:text-white'
			onClick={onClick}
		>
			{children}
		</button>
	);
}

export default Button;

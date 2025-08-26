import { memo } from "react"

type ButtonProps = {
    label: string,
    onClick: React.MouseEventHandler<HTMLButtonElement>
}

const Button = memo(function ({ label, onClick }: ButtonProps) {
    return (
        <button onClick={onClick} className="bg-white text-gray-950 px-4 rounded cursor-pointer py-1 hover:bg-gray-200 transition-colors duration-300">{label}</button>
    )
})

export default Button

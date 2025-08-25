import Option from "./Option";

type OptionsProps = {
    options: string[],
    selected: string,
    onChange: (value: string) => void;
}

function Options({ options, selected, onChange }: OptionsProps) {
    return <ul className="flex flex-col gap-2">
        {options.map((option, idx) => {
            return <Option key={idx} option={option} selected={selected} onChange={onChange} idx={idx} />
        })}
    </ul>
}

export default Options
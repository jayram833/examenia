const labelsArr: string[] = ["a", "b", "c", "d", "e", "f"];
type OptionProps = {
    option: string;
    idx: number;
    selected: string;
    onChange: (value: string) => void;
};
function Option({ option, idx, selected, onChange }: OptionProps) {
    const id = `option-${idx}`;
    return (
        <li className="flex gap-3 items-center">
            <span>{labelsArr[idx]})</span>
            <label htmlFor={id} className="flex gap-1 items-center">
                <input
                    id={id}
                    type="radio"
                    name="option"
                    value={option}
                    checked={selected === option}
                    onChange={(e) => onChange(e.target.value)}
                />
                <span>{option}</span>
            </label>
        </li>
    );
}

export default Option;
interface Props {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
}

const Dropdown = ({ label, options, value, onChange }: Props) => {
  return (
    <div style={{ margin: "10px" }}>
      <label>{label}: </label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
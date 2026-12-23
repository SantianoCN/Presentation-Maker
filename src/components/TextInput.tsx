import styles from './TextInput.module.css';

type TextInputProps = {
    value?: string;
    placeholder?: string;
    type?: 'text' | 'color' | 'number';
    onChange?: (value: string) => void;
};

function TextInput({ value, placeholder, type = 'text', onChange }: TextInputProps) {
    return (
        <input
            className={styles.input}
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange?.(event.currentTarget.value)}
        />
    );
}

export { TextInput };

interface SettingButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function SettingButton({ onClick, className = "" }: SettingButtonProps) {
  return (
    <button className={`setting-btn ${className}`} onClick={onClick}>
      <div className="bar" />
    </button>
  );
}

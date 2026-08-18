export default function AuthAlert({ type = 'error', children }) { if (!children) return null; return <div className={`auth-alert ${type}`} role="alert">{children}</div>; }

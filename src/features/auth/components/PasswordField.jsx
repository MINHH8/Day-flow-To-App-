import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
export default function PasswordField({ label = 'Mật khẩu', ...props }) { const [visible, setVisible] = useState(false); return <label className="field-label">{label}<span className="password-input"><input type={visible ? 'text' : 'password'} {...props} /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>; }

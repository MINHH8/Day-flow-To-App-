import { CheckCircle2, Sparkles } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle, footer, rightAction }) {
  return <main className="auth-page">
    <section className="auth-intro">
      <div className="auth-page-title">{title}</div>
      <div className="intro-copy"><p className="eyebrow">LÀM VIỆC THEO CÁCH CỦA BẠN</p><h1>Một ngày rõ ràng,<br /><em>một tâm trí thảnh thơi.</em></h1><p>Dayflow giúp bạn biến những việc nhỏ thành những bước tiến lớn.</p></div>
      <div className="auth-illustration" aria-hidden="true"><div className="sun"><Sparkles /></div><div className="floating-card card-one"><CheckCircle2 /> Hoàn thành việc quan trọng</div><div className="floating-card card-two">✦ &nbsp; Tập trung vào hôm nay</div><div className="plant">⌇<br />⌇<br />⌇</div></div>
      <small className="copyright">© 2026 Dayflow. Được tạo để bạn làm việc nhẹ nhàng hơn.</small>
    </section>
    <section className="auth-form-area"><div className="auth-form-wrap"><div className="auth-heading"><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{children}{rightAction}{footer}</div></section>
  </main>;
}

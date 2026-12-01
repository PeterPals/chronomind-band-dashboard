import { Lock } from 'lucide-react';
import RecoveryGauge from './RecoveryGauge';

export default function ParentCompanionView({ section, morningRecovery, sleepDuration, sleepDeprived, balance, darkMode }) {
  if (section === 'recovery') {
    return (
      <div className="parent-panel grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
        <RecoveryGauge score={morningRecovery} darkMode={darkMode} />
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold">Thời lượng ngủ đêm qua</h3>
            <p className="mt-1 text-xl font-extrabold">{sleepDuration}</p>
          </div>
          <div className="parent-note">
            <h3 className="font-bold">Gợi ý đồng hành</h3>
            <p className="mt-1 text-sm leading-relaxed">
              {sleepDeprived
                ? 'Đêm qua con ngủ muộn. Tối nay, ba mẹ có thể cùng con sắp xếp một khoảng thư giãn trước giờ ngủ.'
                : 'Ba mẹ có thể động viên con giữ giờ đi ngủ đều đặn bằng cách cùng lên kế hoạch cho buổi tối.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'balance') {
    return (
      <div className="parent-panel space-y-5">
        <div>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-bold">Cân bằng học tập và nghỉ ngơi</h3>
            <span className="text-sm font-bold">{balance}%</span>
          </div>
          <div
            className="parent-meter"
            role="meter"
            aria-label="Cân bằng học tập và nghỉ ngơi"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={balance}
          >
            <div style={{ width: `${balance}%` }} />
          </div>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="parent-note">
            <dt className="text-sm font-semibold">Vận động hôm nay</dt>
            <dd className="my-1 text-xl font-extrabold">84 phút</dd>
            <dd className="text-sm">Đạt 100% mục tiêu</dd>
          </div>
          <div className="parent-note">
            <dt className="text-sm font-semibold">Thời gian cùng gia đình</dt>
            <dd className="my-1 text-xl font-extrabold">8,5 giờ / tuần</dd>
            <dd className="text-sm">Đã dành khung giờ ăn tối lúc 19:00</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <p className="parent-panel flex items-start gap-3 text-sm leading-relaxed">
      <Lock size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>Nhật ký, cảm xúc chi tiết và tiến độ từng môn chỉ hiển thị trong Góc nhìn học sinh.</span>
    </p>
  );
}

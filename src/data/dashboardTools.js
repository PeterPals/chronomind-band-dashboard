import {
  Activity, BarChart3, Bell, BookOpen, Brain, Calendar, Clock, Footprints, Gauge,
  Heart, HeartHandshake, Moon, Plus, Shield, Target, Timer, Users, Watch, Wind,
} from 'lucide-react';

export const dashboardTabs = [
  {
    id: 'biometrics', label: 'Trung tâm Sinh học', icon: Activity, color: 'indigo',
    description: 'Xem cơ thể đã hồi phục thế nào và theo dõi nhịp vận động hôm nay.',
    tools: [
      { id: 'pulse', label: 'Tín hiệu PPG', icon: Heart, summary: 'Nhịp tim, HRV và SpO₂ theo thời gian.', help: 'Trong bản mô phỏng, biểu đồ hiển thị các mẫu nhịp tim (HR), độ biến thiên giữa các nhịp tim (HRV) và độ bão hòa oxy (SpO₂). Chọn một kịch bản ở nút Mô phỏng tín hiệu vòng tay để xem các chỉ số thay đổi.' },
      { id: 'recovery', label: 'Điểm hồi phục', icon: Gauge, summary: 'Xem điểm hồi phục buổi sáng trên thang 100.', help: 'Điểm hồi phục mô phỏng tóm tắt chất lượng giấc ngủ và HRV. Khi chọn kịch bản thiếu ngủ, điểm giảm và dashboard rút ngắn các phiên học hoặc vận động tự xếp.' },
      { id: 'movement', label: 'Vận động trong ngày', icon: Footprints, summary: 'Xem thời gian nghỉ, ngồi và vận động.', help: 'Biểu đồ 24 giờ minh họa cách dữ liệu chuyển động từ cảm biến gia tốc ba trục có thể được phân nhóm thành các mức hoạt động. Biểu đồ dùng dữ liệu mẫu.' },
    ],
  },
  {
    id: 'sleep', label: 'Chu kỳ Giấc ngủ', icon: Moon, color: 'violet',
    description: 'Xem lại đêm qua và chọn khung báo thức phù hợp cho sáng mai.',
    tools: [
      { id: 'stages', label: 'Biểu đồ giấc ngủ', icon: BarChart3, summary: 'Theo dõi các giai đoạn N1, N2, N3 và REM.', help: 'Trục ngang là thời gian trong đêm. Đường bậc thang cho biết giai đoạn ngủ ở mỗi mốc. Kịch bản thiếu ngủ thay dữ liệu mẫu để bạn so sánh hai đêm.' },
      { id: 'alarm', label: 'Báo thức thông minh', icon: Bell, summary: 'Tính khung thức dậy từ giờ ngủ và giờ dậy muộn nhất.', help: 'Công cụ cộng khoảng 15 phút để đi vào giấc ngủ và ước tính theo các chu kỳ 90 phút. Độ ưu tiên ngày mai đặt độ rộng khung báo thức là 20 hoặc 25 phút. Nút đồng bộ minh họa việc gửi khung giờ xuống vòng tay.' },
    ],
  },
  {
    id: 'goals', label: 'Mục tiêu & Chỉ số', icon: Target, color: 'pink',
    description: 'Theo dõi tiến độ học tập và thói quen theo những con số bạn chọn.',
    tools: [
      { id: 'new', label: 'Thêm mục tiêu', icon: Plus, summary: 'Chọn một mẫu hoặc tự đặt chỉ tiêu.', help: 'Nhập mức hiện tại, mức muốn đạt và đơn vị. Bạn có thể đặt số buổi mỗi tuần và thời lượng mỗi buổi. Khi bật tự xếp lịch, ChronoMind dùng khoảng cách tới mục tiêu, nhóm hoạt động và điểm hồi phục để phân bổ các phiên.' },
      { id: 'progress', label: 'Tiến độ mục tiêu', icon: Target, summary: 'Cập nhật chỉ số, chỉnh sửa mục tiêu và đồng bộ lịch.', help: 'Dùng nút cộng, trừ hoặc nhập trực tiếp để ghi tiến độ. Khi đồng bộ được bật, các thay đổi có thể cập nhật các phiên học hoặc vận động do mục tiêu tạo ra.' },
      { id: 'allocation', label: 'Phân bổ thời gian', icon: BarChart3, summary: 'Xem các phiên tự xếp theo ngày và nhóm hoạt động.', help: 'Mỗi cột cộng số phút từ các phiên được tạo bởi mục tiêu. Màu sắc phân biệt tư duy logic, ghi nhớ và sáng tạo, cùng vận động. Khối bên dưới hoặc bên cạnh biểu đồ liệt kê các phiên hôm nay.' },
    ],
  },
  {
    id: 'planner', label: 'Lịch Thời điểm vàng', icon: Calendar, color: 'cyan',
    description: 'Xem lịch học, đánh dấu việc đã làm và tìm thời điểm phù hợp để tập trung.',
    tools: [
      { id: 'schedule', label: 'Lịch học & việc cần làm', icon: Calendar, summary: 'Mở lịch ngày, tuần, tháng hoặc học kỳ.', help: 'Chế độ Ngày cho phép thêm việc và đánh dấu hoàn thành. Khi thêm việc, nhóm hoạt động quyết định khung giờ mặc định. Các chế độ còn lại cho bạn xem lịch và tiến độ ở phạm vi rộng hơn.' },
      { id: 'energy', label: 'Đường cong năng lượng', icon: Activity, summary: 'Xem dự báo năng lượng và mức tập trung theo giờ.', help: 'Hai đường biểu diễn năng lượng và mức tập trung dựa trên dữ liệu mẫu theo giờ. Khi điểm hồi phục giảm hoặc bạn chạy kịch bản thiếu ngủ, mức dự báo giảm theo.' },
    ],
  },
  {
    id: 'mood', label: 'Trợ lý Tinh thần AI', icon: Brain, color: 'violet',
    description: 'Ghi lại cảm xúc và điều chỉnh nhịp học khi bạn cần nghỉ.',
    tools: [
      { id: 'check-in', label: 'Check-in & cân bằng lịch', icon: HeartHandshake, summary: 'Chọn cảm xúc và điều chỉnh việc linh hoạt trong ngày.', help: 'Mỗi lựa chọn cảm xúc hiển thị phản hồi tương ứng. Khi bạn chọn cân bằng lịch, dashboard dời việc linh hoạt chưa hoàn thành và thêm một khoảng nghỉ. Bạn có thể hoàn tác trong Lịch Thời điểm vàng.' },
      { id: 'journal', label: 'Nhật ký cảm xúc', icon: BookOpen, summary: 'Ghi lại những điều bạn muốn giữ riêng.', help: 'Nội dung được giữ trong phiên đang mở và chỉ xuất hiện ở góc nhìn học sinh. Tải lại trang sẽ đưa nhật ký về nội dung mẫu.' },
      { id: 'signals', label: 'Cảm xúc & HRV', icon: Heart, summary: 'Xem HRV bên cạnh cảm xúc bạn đã chọn.', help: 'Mục này đặt giá trị HRV mô phỏng cạnh cảm xúc tự báo cáo. Nếu bạn muốn tạm nghỉ, mở bài thở và làm theo nhịp trên màn hình.' },
    ],
  },
  {
    id: 'band', label: 'Điều khiển Vòng tay', icon: Watch, color: 'amber',
    description: 'Mở bộ hẹn giờ tập trung, bài thở, nhắc vận động và các chế độ vòng tay.',
    tools: [
      { id: 'focus', label: 'Tập trung học đường', icon: Timer, summary: 'Bắt đầu phiên tập trung 25 phút và xem màn hình vòng tay.', help: 'Bật chế độ để chạy đồng hồ 25 phút và mô phỏng ẩn thông báo gây xao nhãng trên màn hình vòng tay. Bạn có thể tạm dừng, chạy tiếp hoặc đặt lại phiên.' },
      { id: 'breathing', label: 'Hít thở 60 giây', icon: Wind, summary: 'Tạm nghỉ và thở theo nhịp trên màn hình.', help: 'Bài tập dẫn bạn qua các pha hít vào, giữ hơi và thở ra trong 60 giây. Khi hoàn thành, các chỉ số nhịp tim và HRV trong bản mô phỏng được cập nhật.' },
      { id: 'breaks', label: 'Nhắc nghỉ Burnout Guard', icon: Clock, summary: 'Xem số phút ngồi liên tục và đặt lại sau khi nghỉ.', help: 'Bộ đếm mô phỏng hiện cảnh báo khi số phút ngồi liên tục đạt 60. Sau khi đứng dậy nghỉ, dùng nút xác nhận để đặt lại bộ đếm. Kịch bản ngồi 95 phút cho phép xem thử cảnh báo.' },
      { id: 'connection', label: 'Thời gian gắn kết', icon: Users, summary: 'Xem những khoảng thời gian dành cho gia đình và bạn bè.', help: 'Các khối gắn kết và nghỉ ngơi được đánh dấu bảo vệ trong lịch mẫu. Tính năng cân bằng lịch chỉ dời việc linh hoạt, nên các khối này giữ nguyên giờ.' },
      { id: 'parent', label: 'Góc nhìn Phụ huynh', icon: Shield, summary: 'Xem trước thông tin được chia sẻ với phụ huynh.', help: 'Góc nhìn này hiển thị các thông tin tổng hợp như tình trạng hồi phục và giấc ngủ. Nhật ký và cảm xúc chi tiết chỉ hiện trong góc nhìn học sinh.' },
    ],
  },
];

export const parentDashboard = {
  id: 'parent',
  label: 'Góc nhìn Phụ huynh',
  icon: Shield,
  color: 'cyan',
  description: 'Theo dõi giấc ngủ và nhịp sinh hoạt của Châu Anh để đồng hành cùng con mỗi ngày.',
  tools: [
    {
      id: 'recovery', label: 'Giấc ngủ & hồi phục', icon: Moon,
      summary: 'Xem thời lượng ngủ, điểm hồi phục và gợi ý đồng hành.',
      help: 'Điểm hồi phục tóm tắt dữ liệu mô phỏng về giấc ngủ và HRV trên thang 100. Khi chạy kịch bản thiếu ngủ, thời lượng ngủ, điểm hồi phục và gợi ý đồng hành thay đổi theo.',
    },
    {
      id: 'balance', label: 'Cân bằng sinh hoạt', icon: HeartHandshake,
      summary: 'Xem mức cân bằng giữa học tập, nghỉ ngơi và vận động.',
      help: 'Mức cân bằng trong bản mô phỏng thay đổi theo kịch bản giấc ngủ. Báo cáo cũng hiển thị thời gian vận động và thời gian dành cho gia đình từ lịch mẫu.',
    },
  ],
};

export function dashboardHref(tab, tool) {
  return `#/${tab}${tool ? `/${tool}` : ''}`;
}

export function readDashboardRoute() {
  const [tabId, toolId] = window.location.hash.slice(2).split('/');
  const tab = window.location.hash.startsWith('#/')
    ? [parentDashboard, ...dashboardTabs].find(({ id }) => id === tabId) ?? dashboardTabs[0]
    : dashboardTabs[0];
  return { tab, tool: tab.tools.find(({ id }) => id === toolId) };
}

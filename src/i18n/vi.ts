const vi = {
  meta: {
    title: 'Habit – Thói quen nhỏ, đều đặn mỗi ngày',
    description: 'Habit là app Android nhắc thói quen như báo thức hoặc nhắc im lặng, đánh dấu một chạm và theo dõi chuỗi ngày. Không cần tài khoản.',
  },
  a11y: { skip: 'Bỏ qua tới nội dung', nav: 'Điều hướng chính', legal: 'Pháp lý', menu: 'Mở menu' },
  nav: { features: 'Tính năng', alarm: 'Báo thức', privacy: 'Quyền riêng tư', faq: 'Hỏi đáp', home: 'Trang chủ' },
  hero: {
    pill: 'APP CHO ANDROID',
    title: [{ t: 'Thói' }, { t: 'quen' }, { t: 'nhỏ,' }, { t: 'đều đặn', hl: true }, { t: 'mỗi' }, { t: 'ngày.' }] as { t: string; hl?: boolean }[],
    lead: 'Đặt lời nhắc như báo thức hoặc nhắc im lặng, đánh dấu khi làm xong và xem chuỗi ngày của bạn lớn dần.',
    cta: 'Tải trên Google Play',
    ghost: 'Xem cách Habit hoạt động',
    ticks: ['Không cần tài khoản', 'Dữ liệu nằm trên máy', 'Tiếng Việt & English'],
    hint: 'Chạm thử một thói quen',
  },
  phone: {
    label: 'Bản dùng thử màn Hôm nay của Habit',
    date: 'Thứ Tư, 2/12', greeting: 'Chào buổi sáng', progress: 'Tiến độ hôm nay', habits: 'thói quen',
    streak: 'Chuỗi {n} ngày', allDone: 'Xong hết rồi!', reset: 'Thử lại', missed: 'Đã lỡ lúc 08:00', mark: 'Đánh dấu', addOne: 'Thêm 1 ly',
    list: {
      water: ['Uống nước', 'Mỗi 2 giờ · Im lặng', 'ly'], meditate: ['Thiền 10 phút', '06:30 · Báo thức'], run: ['Chạy bộ 3 km', '06:45 · Báo thức'],
      vitamin: ['Uống vitamin', '08:00 · Báo thức'], read: ['Đọc sách 20 trang', '21:00 · Im lặng'],
    },
  },
  marquee: ['Uống nước', 'Thiền', 'Chạy bộ', 'Đọc sách', 'Dậy sớm', 'Ngủ đúng giờ', 'Viết nhật ký', 'Tập đàn', 'Tưới cây', 'Gọi cho mẹ'],
  features: {
    title: 'Nhắc, đánh dấu, theo dõi. Chỉ vậy thôi.',
    remind: { title: 'Nhắc đúng lúc, theo cách bạn muốn', body: 'Đặt lời nhắc theo giờ hoặc theo khoảng. Chọn Báo thức có chuông hoặc Im lặng không tiếng.' },
    check: { title: 'Làm xong, đánh dấu một chạm', body: 'Đánh dấu ngay trong app, trên thông báo hay widget màn hình chính. Lỡ giờ cũng không sao, Habit sẽ nhắc bạn.' },
    track: { title: 'Thấy rõ mình có đều đặn không', body: 'Bảng theo dõi cho biết ngày nào bạn đã làm, ngày nào bỏ lỡ. Mỗi lần làm, chuỗi ngày lại dài thêm.', current: 'Chuỗi hiện tại', best: 'Kỷ lục', week: 'Tuần này', days: 'ngày', less: 'Ít', more: 'Nhiều' },
  },
  remindDemo: {
    group: 'Kiểu nhắc', alarm: 'Báo thức', silent: 'Im lặng',
    alarmName: 'Thiền 10 phút', alarmNote: 'Chuông + toàn màn hình đến khi tắt',
    silentName: 'Uống nước · ly 6/8', silentNote: 'Không tiếng, tuỳ chọn rung',
  },
  checkDemo: { app: 'Trong app', widget: 'Trên widget', notif: 'Trên thông báo', name: 'Chạy bộ 3 km', done: 'Đã xong', todo: 'Chưa làm', days: 'ngày', mark: 'Đánh dấu xong', unmark: 'Bỏ đánh dấu' },
  alarm: {
    eyebrow: 'KIỂU BÁO THỨC', title: 'Việc quan trọng thì nhắc như báo thức thật.',
    lead: 'Chuông kêu và hiện toàn màn hình cho đến khi bạn trượt để hoàn thành, nhắc lại sau hoặc tắt. Đổi nền, bố cục và lời nhắn cho từng thói quen.',
    checks: ['Thói quen đếm (8 ly nước) thì bấm +1 ngay trên màn nhắc', '“Nghỉ hôm nay” tối đa 2 lần mỗi tuần mà không mất chuỗi', 'Tạm dừng tất cả khi đi du lịch hay ốm, chuỗi giữ nguyên', '4 loại widget cho màn hình chính'],
    demo: {
      label: 'Bản dùng thử màn báo thức của Habit', date: 'Thứ Tư, 2/12', name: 'Thiền 10 phút', quote: '“Hít thở sâu, bắt đầu ngày mới thật nhẹ.”', chip: 'Chuỗi 12 ngày · đừng để đứt nhé',
      slide: 'Trượt để hoàn thành', complete: 'Hoàn thành', snooze: 'Nhắc lại 10 phút', dismiss: 'Tắt', snoozed: 'Sẽ nhắc lại lúc 06:40', dismissed: 'Đã tắt chuông',
      doneTitle: 'Xong rồi!', doneBody: 'Thiền 10 phút · 06:30', doneChip: 'Chuỗi 13 ngày', again: 'Thử lại', color: 'Màu nền', colors: ['Tím', 'San hô', 'Ngọc', 'Chàm'],
    },
  },
  privacy: {
    title: 'Thói quen của bạn ở trên máy bạn.', more: 'Đọc Chính sách quyền riêng tư',
    cards: [
      ['user', 'Không tài khoản', 'Mở app là dùng, không đăng ký.'],
      ['phone', 'Lưu trên máy', 'Thói quen, lịch sử, ghi chú nằm trong bộ nhớ riêng của Habit.'],
      ['chat', 'Feedback do bạn gửi', 'Chỉ gồm số sao, lời nhắn và phiên bản app.'],
      ['trash', 'Xoá bất cứ lúc nào', 'Cài đặt › Giới thiệu › Xoá dữ liệu.'],
    ] as ['user' | 'phone' | 'chat' | 'trash', string, string][],
  },
  faq: {
    title: 'Hỏi đáp',
    items: [
      ['Vì sao lời nhắc của tôi đến trễ?', 'Từ Android 14, quyền Báo thức đúng giờ tắt sẵn. Thiếu quyền này, lời nhắc có thể trễ tới 10 phút. Habit hướng dẫn bạn bật nó ngay lần mở đầu tiên và trong Cài đặt › Độ tin cậy nhắc nhở.'],
      ['Máy Xiaomi, Oppo, Samsung không báo khi app đã đóng?', 'Một số hãng tắt app chạy nền để tiết kiệm pin. Bật “Không giới hạn pin” và “Tự khởi chạy” cho Habit, app có hướng dẫn riêng cho từng hãng.'],
    ] as [string, string][],
    dataQuestion: 'Dữ liệu của tôi nằm ở đâu?',
  },
  final: { title: 'Bắt đầu với một việc nhỏ.', body: 'Hai phút mỗi ngày vẫn tính.' },
  footer: { contact: 'Liên hệ' },
  legal: { toc: 'Trong trang này', contactTitle: 'Cần liên hệ?', contactBody: 'Gửi qua Giới thiệu › Gửi feedback trong app, hoặc email cho chúng tôi.' },
  notFound: { body: 'Trang bạn tìm không có ở đây.', home: 'Về trang chủ' },
};
export default vi;
export type Dict = typeof vi;

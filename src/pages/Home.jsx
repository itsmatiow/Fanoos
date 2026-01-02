// export default function Home() {
//   return (
//     <div>
//       <h1 className="text-xl font-bold">سامانه مراسم مذهبی</h1>
//     </div>
//   );
// }
import { useState } from "react";

export default function Home() {
  // فعلاً چند تا داده تستی می‌گذاریم تا صفحه خالی نباشد
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "جشن ولادت",
      date: "۱۴۰۲/۱۰/۲۰",
      time: "۱۹:۳۰",
      location: "تهران، حسینیه اعظم",
      speaker: "حاج آقا عالی",
    },
    {
      id: 2,
      title: "مراسم دعای کمیل",
      date: "۱۴۰۲/۱۰/۲۱",
      time: "۲۰:۰۰",
      location: "مشهد، حرم مطهر",
      speaker: "مداح اهل بیت",
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* هدر سایت */}
      <header className="bg-emerald-600 text-white p-6 shadow-lg">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">
            سامانه اطلاع‌رسانی هیئت‌ها
          </h1>
          <p className="text-emerald-100">مرجع اعلام مراسم‌های مذهبی کشور</p>
        </div>
      </header>

      {/* لیست مراسم‌ها */}
      <main className="container mx-auto p-4 max-w-2xl">
        <div className="space-y-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white p-5 rounded-xl shadow border-r-4 border-emerald-500 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold text-gray-800">
                  {event.title}
                </h2>
                <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full">
                  {event.date}
                </span>
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <p>⏰ ساعت: {event.time}</p>
                <p>📍 مکان: {event.location}</p>
                <p>🎙 سخنران/مداح: {event.speaker}</p>
              </div>
            </div>
          ))}
        </div>

        {/* پیام خالی بودن (برای آینده) */}
        {events.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            هنوز مراسمی ثبت نشده است.
          </div>
        )}
      </main>

      {/* فوتر */}
      <footer className="text-center text-gray-400 text-sm p-4 mt-8">
        طراحی شده توسط ربات هوشمند هیئت
      </footer>
    </div>
  );
}

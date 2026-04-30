// ✅ BroadcastChannel للتواصل بين التابات
const channel = new BroadcastChannel("qr-attend-channel");

// ================= EVENTS =================
export const EVENTS = {
  ATTENDANCE_RECORDED: "ATTENDANCE_RECORDED",
  LECTURE_ADDED: "LECTURE_ADDED",
  LECTURE_DELETED: "LECTURE_DELETED",
  COURSE_ADDED: "COURSE_ADDED",
  COURSE_DELETED: "COURSE_DELETED",
  STUDENT_ENROLLED: "STUDENT_ENROLLED",
};

// ✅ إرسال حدث
export const broadcast = (event, data) => {
  channel.postMessage({ event, data, timestamp: Date.now() });
};

// ✅ الاستماع لحدث
export const listen = (callback) => {
  channel.onmessage = (msg) => callback(msg.data);
};

// ✅ إيقاف الاستماع
export const stopListening = () => {
  channel.onmessage = null;
};
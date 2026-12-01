
// Encode teks agar aman di URL
export const encodeForShare = (text) => encodeURIComponent(text);

// Generate link undangan
export const generateInvitationLink = (name) => {
  if (!name?.trim()) return "";

  const guestName = encodeURIComponent(name.trim());

  return `https://sally-adit.vercel.app/${guestName}`;
};

// Generate teks undangan lengkap
export const generateShareText = (name, invitationLink) => {
  if (!name?.trim() || !invitationLink) return "";

  return `*Assalamu’alaikum Warrahmatullahi Wabarakatuh*

Maha suci Allah yang telah menjadikan segala sesuatu lebih indah dan sempurna.

Dengan segala kerendahan hati, izinkan kami mengundang Bapak/Ibu/Saudara/i *${name.trim()}* untuk dapat menghadiri acara pernikahan kami.

*Ayu Salimah Aminy & Aditia Maulidan*

Berikut tautan undangan pernikahan kami:
${invitationLink}

Kehadiran, doa dan restu Bapak/Ibu/Saudara/i adalah kado terindah bagi kami. Tidak ada yang dapat kami ungkapkan selain rasa terima kasih dari hati yang tulus dan dalam.

Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Kami yang berbahagia,

*Sally & Adit*

*Note:*

*Pastikan perangkat Anda terhubung dengan jaringan internet yang stabil dan memiliki sinyal yang kuat agar undangan dapat dibuka dengan lancar.*

*Untuk tampilan terbaik sesuai desain aslinya, silakan buka undangan melalui Safari atau Google Chrome menggunakan mode terang (Light Mode), bukan mode gelap (Dark Mode).*

Terima kasih atas perhatian dan doa restunya.

*Wassalamu’alaikum Warrahmatullahi Wabarakatuh*`;
};

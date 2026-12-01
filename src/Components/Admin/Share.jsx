// encode teks agar aman di URL
export const encodeForShare = (text) => encodeURIComponent(text);

// generate link undangan
export const generateInvitationLink = (name) =>
  // name ? `https://alpi-ndah-nikahflix.vercel.app/${name.toLowerCase()}` : "";
     name
  ? `https://best-seller3.vercel.app/${encodeURIComponent(name)}`
  : "";

// generate teks undangan lengkap
export const generateShareText = (name, invitationLink) =>
  name
    ? `*Assalamu’alaikum Warrahmatullahi Wabarakatuh*

Maha suci Allah yang telah menjadikan segala sesuatu lebih indah dan sempurna.

Dengan segala kerendahan hati, izinkan kami mengundang Bapak/Ibu/Saudara/i *${name}* untuk dapat menghadiri acara pernikahan kami. 

Berikut tautan undangan pernikahan kami:
${invitationLink}

Kehadiran, doa dan restu Bapak/Ibu/Saudara/i adalah kado terindah bagi kami. Tidak ada yang dapat kami ungkapkan selain rasa terima kasih dari hati yang tulus dan dalam.

Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Kami yang berbahagia,

*Sally & Adit*

Terima kasih atas perhatian dan doa restunya.

*Wassalamu’alaikum Warrahmatullahi Wabarakatuh*`
    : "";
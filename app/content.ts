export const shortBio = "Jackson Porter is a concert pianist at Clemson University, a 2026 MTAC Sonata/Sonatina Competition first-place awardee, and an expressive interpreter exploring classical music across eras.";

export const longBio = [
  "Jackson Porter is a classical pianist and trumpeter pursuing a B.A. in Performing Arts with a Music Concentration at Clemson University (2026-2030). From 2024 to 2026, he studied piano privately with Dr. Samuel Grodin at the Colburn Community School of Performing Arts in Los Angeles.",
  "On November 12, 2026, Porter gave the world premiere of Wesley Stine's Romanze in D, a duet for violin and piano, at a composer-hosted event in Seneca, South Carolina. That year he also won first place in the Music Teachers' Association of California Sonata/Sonatina Competition with Beethoven's Sonata in C minor, Op. 10 No. 1. At the 2021 International Piano Festival in Bulgaria, he earned third place performing Mozart's Sonata in C major, K. 330, and Chopin's Polonaise in A major, Op. 40 No. 1.",
  "As a collaborative pianist, Porter has accompanied soloists in orchestral reductions of Mozart's Violin Concerto No. 4 and the third movement of Haydn's Trumpet Concerto. He has also accompanied vocalists and violinists. His ensemble work spans classical, marching band, and Latin jazz settings. He served as first-chair trumpet and section leader in the Eagle Rock Symphonic Band (2024-2026), played keyboard in the Eagle Rock Latin Jazz Band (2022-2026), and joined Clemson Tiger Band as third trumpet in 2026.",
  "An advanced sight-reader, Porter works with MuseScore and Sibelius and composed the score for a short film as part of IB Music. His career goal is to join a high-level professional orchestra as a pianist while continuing to perform as a solo artist.",
];

export const careerGoal = "Join a high-level professional ensemble as a pianist and perform as a solo artist, building on experience in competition, ensemble, and world-premiere performance.";
export const availability = "Available for solo recitals, accompanying, and new music collaboration.";

export const booking = {
  email: "jep9@clemson.edu",
  instagram: "https://www.instagram.com/",
  youtube: "https://youtube.com/playlist?list=PLIpRCUfvnksI&si=h90ogJbZoKdzcpHo",
};

export type Recording = {
  title: string;
  composer: string;
  year: string;
  embedUrl?: string;
};

// Use a YouTube /embed/ or Vimeo /video/ URL when a recording is ready.
export const recordings: Recording[] = [
  {
    title: "Carnival of the Animals Mvts. 11-14",
    composer: "Camille Saint-Saëns",
    year: "2026",
    embedUrl: "https://www.youtube.com/embed/fTW3JiRWQfY?si=XAu967mMU_v4pXd5&amp;start=1678"
  },
  {
    title: "Ballade no. 3 in A-flat Major",
    composer: "Frédéric Chopin",
    year: "2025",
    embedUrl: "https://www.youtube.com/embed/VwvxFUoxA-s?si=WWUi0a2IpwLi2F8P"
  },
  {
    title: "Beethoven Sonata in C minor, Op. 10 No. 1",
    composer: "Ludwig van Beethoven",
    year: "2025",
    embedUrl: "https://www.youtube.com/embed/xO6uPCCGbYI?si=Pb2pUUBrQ2u3Uoyr"
  },
  {
    title: "Prelude in B-flat Major BWV 866",
    composer: "J.S. Bach",
    year: "2025",
    embedUrl: "https://www.youtube.com/embed/pq0kemd-UFo?si=M86ErCkky1e9PIGk"
  },
  {
    title: "Fugue in B-Flat Major BWV 866",
    composer: "J.S. Bach",
    year: "2025",
    embedUrl: "https://www.youtube.com/embed/wRjiPSDXwk0?si=0GsB-w2AMIqqwMYo"
  },
  {
    title: "Etude op. 10 no. 5 \"Black Keys\"",
    composer: "Frédéric Chopin",
    year: "2025",
    embedUrl: "https://www.youtube.com/embed/WuhtKxz_cno?si=vt8WNPLYOOR-VcBj"
  }
];

export const audioTrack = { title: "", src: "" };

export const compositions: { title: string; description: string; year: string; instrumentation: string; video?: Recording; recordingUrl?: string; scoreUrl?: string }[] = [
  {
    title: "Pachacuti - Short Film",
    description: 'Pachacuti is a short 5-minute anti-film inspired by Koyaanisqatsi that explores the acceleration of human civilization, fighting against the carrying capacity of the planet.  Inspired by non-narrative film scoring traditions, such as that of Koyaanisqatsi (1984), Kenneth Archer and Jackson Porter create a film that completely lacks naration and story. The title Pachacuti  translates from Quechua as "he who transforms the earth," "earth-shaker," or "reverser of the world". The score is separated into 5 movements which last around 1 minute, each with its own portrayal of the relationship between human civilization and nature.',
    year: "2026",
    instrumentation: "Piano & Symphony Orchestra",
    video: {
      title: "Pachacuti - Short Film",
      composer: "Kenneth Archer & Jackson Porter",
      year: "2026",
      embedUrl: "https://www.youtube.com/embed/sll_HRlPTW0?si=wLglfXA6aHGv_vM1"
    }
  },
];

export const upcomingPerformances: { date: string; title: string; venue: string }[] = [];

export const testimonials: { quote: string; attribution: string }[] = [];

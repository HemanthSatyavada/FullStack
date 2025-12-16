import { useEffect, useMemo, useState } from 'react';
import DataTable from '../components/DataTable.jsx';

export default function Welcome() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('user');
    if (raw) setUser(JSON.parse(raw));
  }, []);

 
  const demoData = useMemo(() => {
    const base = [
      { title: 'One Piece', type: 'Manga', genre: 'Shonen' },
      { title: 'Berserk', type: 'Manga', genre: 'Seinen' },
      { title: 'Fruits Basket', type: 'Manga', genre: 'Shojo' },
      { title: 'Solo Leveling', type: 'Manhwa', genre: 'Action' },
      { title: 'Tower of God', type: 'Manhwa', genre: 'Fantasy' },
      { title: 'Vinland Saga', type: 'Manga', genre: 'Seinen' },
      { title: 'My Hero Academia', type: 'Manga', genre: 'Shonen' },
      { title: 'True Beauty', type: 'Manhwa', genre: 'Romance' },
      { title: 'Lookism', type: 'Manhwa', genre: 'Modern' },
      { title: 'Barakamon', type: 'Manga', genre: 'Slice of Life' },
      { title: 'Weak Hero', type: 'Manhwa', genre: 'Action' },
      { title: 'Pluto', type: 'Manga', genre: 'Sci-Fi' },
      { title: 'Uzumaki', type: 'Manga', genre: 'Horror' },
      { title: 'Noblesse', type: 'Manhwa', genre: 'Fantasy' },
      { title: 'Cheese in the Trap', type: 'Manhwa', genre: 'Drama' },
      { title: 'Skip Beat!', type: 'Manga', genre: 'Shojo' },
      { title: 'Blame!', type: 'Manga', genre: 'Sci-Fi' },
      { title: 'Yumi’s Cells', type: 'Manhwa', genre: 'Comedy' },
      { title: 'The Breaker', type: 'Manhwa', genre: 'Action' },
      { title: 'Made in Abyss', type: 'Manga', genre: 'Fantasy' },
    ];
   
    return base;
  }, []);

  return (
    
    <div className="card">
      {/* <div className="card">
      <h2>Welcome!</h2>
      <p>Your registration is complete.</p>
      {userId && <p>Your user ID: {userId}</p>}

      <div className="actions">
        <Button variant="success" onClick={() => nav("/upload")}>
          Upload Manga/Manhwa
        </Button>
        <Button variant="secondary" onClick={() => nav("/content")}>
          View Content List
        </Button>
      </div>
    </div> */}
      <h3>Welcome</h3>
      {user ? (
        <>
          <p>Welcome, <span className="badge">{user.firstName} {user.lastName}</span>!</p>
          <p className="help">Below is a simple data table demo with sorting, filtering and pagination.</p>
          <DataTable
            data={demoData}
            columns={[
              { key: 'title', label: 'Title' },
              { key: 'type', label: 'Type' },
              { key: 'genre', label: 'Genre' },
            ]}
          />
        </>
      ) : (
        <>
          <p className="help">No user found. Please register first.</p>
        </>
      )}
    </div>
  );
}

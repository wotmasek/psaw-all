import 'bootstrap/dist/css/bootstrap.min.css';
import { RenderFilm } from './components/RenderFilm';
import { RenderBook } from './components/RenderBook';
import { RenderAlbum } from './components/RenderAlbum';
import { RenderSection } from './components/RenderSection';
import { albumy, filmy, ksiazki } from './data';

const posortowaneFilmy = [...filmy].sort((a, b) => a.tytul.localeCompare(b.tytul));
const posortowaneKsiazki = [...ksiazki].sort((a, b) => a.tytul.localeCompare(b.tytul));
const posortowaneAlbumy = [...albumy].sort((a, b) => a.tytul.localeCompare(b.tytul));

const filmyPo2010 = filmy.filter((film) => film.rok_wydania > 2010);
const ksiazkiOdNajnowszej = [...ksiazki].sort((a, b) => b.rok_wydania - a.rok_wydania);
const albumZNajwiecejUtworow = [...albumy].sort((a, b) => b.utwory.length - a.utwory.length)[0];

function App() {
  return (
    <div className="container">
      <h1>Moja biblioteka</h1>

      <RenderSection tytul="Filmy">
        <div className="row">
          { posortowaneFilmy.map((film) => (
            <RenderFilm key={film.tytul} {...film} />
          ))}
        </div>
      </RenderSection>

      <RenderSection tytul="Książki">
        <div className="row">
          { posortowaneKsiazki.map((ksiazka) => (
            <RenderBook key={ksiazka.tytul} {...ksiazka} />
          ))}
        </div>
      </RenderSection>

      <RenderSection tytul="Albumy muzyczne">
        <div className="row">
          { posortowaneAlbumy.map((album) => (
            <RenderAlbum key={album.tytul} {...album} />
          ))}
        </div>
      </RenderSection>

      <RenderSection tytul="Filmy wydane po 2010 roku">
        <div className="row">
          { filmyPo2010.map((film) => (
            <RenderFilm key={film.tytul} {...film} />
          ))}
        </div>
      </RenderSection>

      <RenderSection tytul="Książki od najnowszej">
        <div className="row">
          { ksiazkiOdNajnowszej.map((ksiazka) => (
            <RenderBook key={ksiazka.tytul} {...ksiazka} />
          ))}
        </div>
      </RenderSection>

      <RenderSection tytul="Album z największą liczbą utworów">
        <div className="row">
          <RenderAlbum key={albumZNajwiecejUtworow.tytul} {...albumZNajwiecejUtworow} />
        </div>
      </RenderSection>
    </div>
  )
}

export default App

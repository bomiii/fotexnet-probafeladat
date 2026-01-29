'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { AiOutlineClose } from 'react-icons/ai';
import SubHeader from '@/components/SubHeader';
import Pagination from '@/components/Pagination';

interface Artist {
  id: number;
  name: string;
  albumCount: number;
  portrait: string;
}

export default function Artists() {

  const searchParams = useSearchParams();
  const router = useRouter();

  const urlSearch = searchParams.get('search') || 'Szabo';
  const urlPage = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(urlSearch); 
  const [search, setSearch] = useState(urlSearch);          
  const [sort, setSort] = useState('alpha-asc');
  const [artists, setArtists] = useState<Artist[]>([]);
  const [currentPage, setCurrentPage] = useState(urlPage);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  {/* URL FRISSITES */}
  const updateURL = (searchVal: string, page: number) => {
    const params = new URLSearchParams();
    if (searchVal) params.set('search', searchVal);
    if (page > 1) params.set('page', page.toString());
    router.replace(`/artists?${params.toString()}`);
  };
  {/* URL FRISSITES */}

  {/* ADATOK ELKERESE */}
  const fetchArtists = useCallback(async () => {
    setLoading(true);
    try {
      const perPage = 50;
      const url = new URL('https://exam.api.fotex.net/api/artists');
      url.searchParams.set('include_image', 'true');
      url.searchParams.set('search', search);
      url.searchParams.set('page', currentPage.toString());
      url.searchParams.set('per_page', perPage.toString());

      const res = await fetch(url.toString());
      const data = await res.json();

      if (!res.ok) {
        setArtists([]);
        setTotalPages(1);
        // 🔹 alert a felhasználónak
        alert(data.message || 'Hiba történt a betöltéskor');
        return;
      }

      setArtists(data.data);
      setTotalPages(data.pagination.total_pages);
    } catch (err) {
      console.error(err);
      setArtists([]);
      setTotalPages(1);
      alert('Hiba történt a betöltéskor'); // 🔹 network vagy egyéb hiba
    } finally {
      setLoading(false);
    }
  }, [search, currentPage]);
  {/* ADATOK ELKERESE */}

  {/* KERESES ENTER LEUTESERE */}
  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setCurrentPage(1);
      setSearch(searchInput);
    }
  };
  {/* KERESES ENTER LEUTESERE */}

  
  useEffect(() => {
    fetchArtists();
    updateURL(search, currentPage);
  }, [search, currentPage, fetchArtists]);

  {/* RENDEZES */}
  const handleSortChange = (newSort: string) => {
    setSort(newSort);
    setArtists((prev) => {
      const sorted = [...prev];
      switch (newSort) {
        case 'alpha-asc': sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'alpha-desc': sorted.sort((a, b) => b.name.localeCompare(a.name)); break;
        case 'album-asc': sorted.sort((a, b) => a.albumCount - b.albumCount); break;
        case 'album-desc': sorted.sort((a, b) => b.albumCount - a.albumCount); break;
      }
      return sorted;
    });
  };
  {/* RENDEZES */}

  {/* LAPOZAS */}
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  {/* LAPOZAS */}

  return (
    <>
      <SubHeader title="Előadók" breadcrumbs={[]} />

      <div className="mx-auto max-w-6xl grid gap-2 sm:gap-6  sm:grid-cols-2 px-6 pt-6">

        {/* KERESES INPUT */}
        <div className="relative">
          <input
            type="text"
            placeholder="Keresés előadó nevére..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearchKey}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-400"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput('')}
              className="absolute inset-y-0 right-0 flex items-center pr-2 text-gray-400 hover:text-green-400 transition-colors"
            >
              <AiOutlineClose size={16} />
            </button>
          )}
        </div>
        {/* KERESES INPUT */}

        {/* RENDEZES SELECT */}
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="appearance-none w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white cursor-pointer"
          >
            <option value="alpha-asc">Név ↑ (A–Z)</option>
            <option value="alpha-desc">Név ↓ (Z–A)</option>
            <option value="album-asc">Album szám ↑</option>
            <option value="album-desc">Album szám ↓</option>
          </select>

          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg
              className="h-4 w-4 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      {/* RENDEZES SELECT */}

      </div>

      {/* ELOADOK LISTA */}
      <section className="mx-auto max-w-6xl p-6">
        {loading ? (
          <p className="text-center text-gray-500">Betöltés...</p>
        ) : artists.length === 0 ? (
          <p className="text-center text-gray-500">Nincs találat a keresésre.</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {artists.map((item) => (
              <li key={item.id} className="overflow-hidden rounded-lg bg-white">
                <figure className="group border border-gray-100 rounded-lg hover:shadow-lg transition-shadow cursor-pointer">
                  <img
                    src={item.portrait}
                    alt={item.name}
                    className="w-full aspect-square object-cover rounded-md"
                  />
                  <figcaption className="p-4 text-center">
                    <h4 className="font-semibold text-gray-800 group-hover:text-green-400 transition-colors">
                      {item.name}
                    </h4>
                    <p className="mt-1 text-sm text-gray-500">{item.albumCount} album</p>
                  </figcaption>
                </figure>
              </li>
            ))}
            
          </ul>
        )}

        {/* Lapozó */}
        {artists.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </section>
      {/* ELOADOK LISTA */}

    </>
  );
}

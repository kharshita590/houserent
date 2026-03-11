import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import PropertyCard from '../components/PropertyCard';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';

const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Surat'];
const TYPES = ['apartment', 'house', 'villa', 'studio', 'condo', 'townhouse'];

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || '',
    type: searchParams.get('type') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    page: 1
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
      const { data } = await api.get('/properties', { params });
      setProperties(data.properties);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProperties(); }, [filters.page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(f => ({ ...f, page: 1 }));
    fetchProperties();
  };

  const clearFilters = () => {
    setFilters({ search: '', city: '', type: '', minPrice: '', maxPrice: '', bedrooms: '', page: 1 });
  };

  const activeFiltersCount = [filters.city, filters.type, filters.minPrice, filters.maxPrice, filters.bedrooms].filter(Boolean).length;

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ marginBottom: 8 }}>Find Properties</h1>
          <p>Browse verified rental listings across India</p>
        </div>

        {/* Search + Filter toggle */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flex: 1, minWidth: 240, background: 'white', borderRadius: '50px', padding: '4px 4px 4px 16px', border: '1.5px solid var(--border)', gap: 8, alignItems: 'center' }}>
            <FiSearch color="var(--text-muted)" size={16} />
            <input value={filters.search} onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
              placeholder="Search properties..."
              style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}
            />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
          </div>
          <button type="button" className={`btn btn-secondary`}
            onClick={() => setShowFilters(!showFilters)}
            style={{ position: 'relative', ...(showFilters ? { borderColor: 'var(--terracotta)', color: 'var(--terracotta)' } : {}) }}>
            <FiFilter size={15} /> Filters
            {activeFiltersCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -6, width: 18, height: 18, background: 'var(--terracotta)', color: 'white', borderRadius: '50%', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {activeFiltersCount}
              </span>
            )}
          </button>
          {activeFiltersCount > 0 && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
              <FiX size={14} /> Clear
            </button>
          )}
        </form>

        {/* Filter panel */}
        {showFilters && (
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 24, marginBottom: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }} className="fade-in">
            <div className="form-group">
              <label className="form-label">City</label>
              <select className="form-select" value={filters.city} onChange={e => setFilters(f => ({ ...f, city: e.target.value }))}>
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Property Type</label>
              <select className="form-select" value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
                <option value="">All Types</option>
                {TYPES.map(t => <option key={t} value={t} style={{ textTransform: 'capitalize' }}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Min Price (₹)</label>
              <input className="form-input" type="number" placeholder="0" value={filters.minPrice} onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Max Price (₹)</label>
              <input className="form-input" type="number" placeholder="Any" value={filters.maxPrice} onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Bedrooms</label>
              <select className="form-select" value={filters.bedrooms} onChange={e => setFilters(f => ({ ...f, bedrooms: e.target.value }))}>
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}{n === 5 ? '+' : ''}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={fetchProperties}>
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : properties.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🏠</div>
            <h3>No properties found</h3>
            <p>Try adjusting your search filters</p>
            <button className="btn btn-secondary" style={{ marginTop: 16 }} onClick={clearFilters}>Clear Filters</button>
          </div>
        ) : (
          <>
            <p style={{ marginBottom: 20, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Showing {properties.length} of {pagination.total} properties
            </p>
            <div className="grid-auto">
              {properties.map((p, i) => <PropertyCard key={p._id} property={p} index={i} />)}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40 }}>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setFilters(f => ({ ...f, page: p }))}
                    className="btn btn-sm"
                    style={{
                      width: 40, justifyContent: 'center',
                      background: filters.page === p ? 'var(--terracotta)' : 'white',
                      color: filters.page === p ? 'white' : 'var(--text-secondary)',
                      border: '1.5px solid var(--border)'
                    }}>
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

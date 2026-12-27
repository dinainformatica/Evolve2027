import { useState } from "react" 

import { Search, BookOpen, Plus } from "lucide-react"

import { searchBooks } from '../services/bookApi';

const emptyBook = {
    title: '',
    author: '',
    totalPages: '',
    cover: ''
};

export default function Books({ books, addBook }) {

    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [form, setForm] = useState(emptyBook);
    const [showForm, setShowForm] = useState(false);

    async function handleSearch(event) {
        event.preventDefault();

        if(!query.trim())
            return;

        setLoading(true);
        setMessage('');
        setResults([]);

        try {

            const books = await searchBooks(query);

            setResults(books);

            if(books.length === 0) {
                setMessage('Nenhum livro encontrado.');
            }
        } catch {
            setMessage('Não foi possível realizar a pesquisa.')
        } finally {
            setLoading(false);
        }
    }

    function selectBook(book) {
        setForm(book);
        setShowForm(true);
    }

    function handleAddBook(event) {

        event.preventDefault();

        if (!form.title.trim() || Number(form.totalPages) < 1) {
            return;
        }

        addBook({
            ...form,
            title: form.title.trim()
        });

        setForm(emptyBook);
        setShowForm(false);
        setResults([]);
        setMessage('Livro cadastrado com sucesso!');
    }


    return (
       <section className="books-page">
            <div className="welcome">

                <span className="eyebrow">
                    MINHAS LEITURAS
                </span>

                <h1>Minha <span>Biblioteca</span></h1>

                <p>Acompanhe os livros que fazem parte da sua jornada.</p>
            </div>

            <div className="panel book-search-panel">

                <div className="books-section-header">

                    <h2>Pesquisar livros</h2>

                    <button
                        className="book-primary-button"
                        onClick={() => {
                            setForm(emptyBook);
                            setShowForm(true);
                        }}
                    >
                        <Plus size={18} />
                        Cadastro manual
                    </button>
                </div>

                <form className="book-search-form" onSubmit={handleSearch}>

                    <input 
                        type="text"
                        placeholder="Nome do livro ou autor..."
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                    />

                    <button
                        className="book-primary-button"
                        disabled={loading}
                    >
                        <Search size={18} />
                        {loading ? 'Buscando...' : 'Pesquisar'}
                    </button>
                </form>

                {message && <p className="books-message">{message}</p>}


                <div className="book-results">
                    {results.map(book => (
                        <div className="book-result" key={book.externalId}>

                            <div className="book-cover">

                                {book.cover ? (
                                    <img src={book.cover} alt={book.title} />
                                ) : (
                                    <BookOpen size={28} />
                                )}
                            </div>

                            <div className="book-information">
                                <h3>
                                    {book.title}
                                </h3>

                                <p>
                                    {book.author || 'Autor não informado'}
                                </p>
                            </div>

                            <button
                                className="book-secondary-button"
                                onClick={() => selectBook(book)}
                            >
                                <Plus size={16} />
                                Selecionar
                            </button>
                        </div>
                    ))}
                </div>

                {showForm && (
                    <form className="book-register-form" onSubmit={handleAddBook}>
                        <h3>Dados do livro</h3>

                        <label>
                            Título

                            <input 
                                required
                                value={form.title}
                                onChange={event => setForm({
                                    ...form,
                                    title: event.target.value
                                })}
                            />
                        </label>

                        <label>
                            Autor

                            <input 
                                value={form.author}
                                onChange={event => setForm({
                                    ...form,
                                    author: event.target.value
                                })}
                            />
                        </label>

                        <label>
                            Total de páginas

                            <input
                                type="number"
                                min="1"
                                required
                                value={form.totalPages}
                                onChange={event => setForm({
                                     ...form,
                                    totalPages: event.target.value
                                })}
                            />
                        </label>

                        <div className="book-form-actions">

                            <button
                                type="button"
                                className="book-secondary-button"
                                onClick={() => setShowForm(false)}
                            >
                                Cancelar
                            </button>

                            <button className="book-primary-button">
                                Adicionar livro
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <h2 className="library-title">
                Meus livros ({books.length})
            </h2>

            <div className="library-grid">

                {books.map(book => (
                    <article className="panel library-card" key={book.id}>

                        <div className="library-cover">

                            {book.cover ? (
                                <img src={book.cover} alt={book.title} />
                            ) : (
                                <BookOpen size={40} />
                            )}
                        </div>

                        <div className="library-information">

                            <span className="reading-status">
                                A ler
                            </span>

                            <h3>
                                {book.title}
                            </h3>

                            <p>
                                {book.author}
                            </p>

                            <small>
                                {book.totalPages} páginas
                            </small>
                        </div>
                    </article>
                ))}
            </div>

            {books.length === 0 && (
                <div className="panel empty-activities">
                    <BookOpen size={36} />

                    <h3>Nenhum livro cadastrado</h3>

                    <p>Adicione seu primeiro livro de 2027.</p>
                </div>
            )}
       </section>
    )
}
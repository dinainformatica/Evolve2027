export async function searchBooks(query) {

    const params = new URLSearchParams({
        q: query,
        limit: '12',
        fields: 'key,title,author_name,cover_i,number_of_pages_median'
    });

    const response = await fetch(
        `https://openlibrary.org/search.json?${params}`
    );

    if(!response.ok) {
        throw new Error('Erro ao buscar livros');
    }

    const data = await response.json();

    return data.docs.map(book => ({
        externalId: book.key,
        title: book.title,
        author: book.author_name?.join(', ') || '',
        totalPages: book.number_of_pages_median || '',
        cover: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` 
            : ''
    }));
}
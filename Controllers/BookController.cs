using lab09_API.Models;
using Microsoft.AspNetCore.Mvc;

namespace lab09_API.Controllers
{
    [ApiController]
    public class BookController : Controller  
    {
        private readonly AppDbContext _context;
        public BookController(AppDbContext context) { _context = context; }

        [HttpGet("/Book/Index")]
        public IActionResult Index() => View();

        [HttpGet("/api/book")]
        public IActionResult GetAll()
        {
            var books = _context.Books.ToList();
            return Ok(books);
        }

        [HttpGet("/api/book/{id}")]
        public IActionResult GetById(int id)
        {
            var book = _context.Books.Find(id);
            if (book == null) return NotFound();
            return Ok(book);
        }

        [HttpPost("/api/book")]
        public IActionResult Create([FromBody] Book book)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            _context.Books.Add(book);
            _context.SaveChanges();
            return Ok(book);
        }

        [HttpPut("/api/book/{id}")]
        public IActionResult Update(int id, [FromBody] Book book)
        {
            var existing = _context.Books.Find(id);
            if (existing == null) return NotFound();
            if (!ModelState.IsValid) return BadRequest(ModelState);
            existing.Title = book.Title;
            existing.Author = book.Author;
            existing.Price = book.Price;
            _context.SaveChanges();
            return Ok(existing);
        }

        [HttpDelete("/api/book/{id}")]
        public IActionResult Delete(int id)
        {
            var book = _context.Books.Find(id);
            if (book == null) return NotFound();
            _context.Books.Remove(book);
            _context.SaveChanges();
            return Ok(new { message = $"Đã xóa '{book.Title}'" });
        }
    }
}
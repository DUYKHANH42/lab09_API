using Microsoft.EntityFrameworkCore;

namespace lab09_API.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        public DbSet<Book> Books { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Book>().HasData(
                new Book { Id = 1, Title = "The Great Gatsby", Author = "F. Scott Fitzgerald", Price = 120000 },
                new Book { Id = 2, Title = "To Kill a Mockingbird", Author = "Harper Lee", Price = 89000 },
                new Book { Id = 3, Title = "1984", Author = "George Orwell", Price = 150000 },
                new Book { Id = 4, Title = "Pride and Prejudice", Author = "Jane Austen", Price = 110000 },
                new Book { Id = 5, Title = "The Catcher in the Rye", Author = "J.D. Salinger", Price = 95000 },
                new Book { Id = 6, Title = "The Hobbit", Author = "J.R.R. Tolkien", Price = 130000 },
                new Book { Id = 7, Title = "Tắt đèn", Author = "Ngô Tất Tố", Price = 50000 }
                );
        }
    }
}

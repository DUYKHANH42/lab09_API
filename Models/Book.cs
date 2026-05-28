using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;
namespace lab09_API.Models
{
    public class Book
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Không được để trống tên sách.")]
        public string Title { get; set; }
        [Required(ErrorMessage = "Không được để trống tên tác giả.")]
        public string Author { get; set; }
        [Range(0.01, double.MaxValue, ErrorMessage = "Giá phải lớn hơn 0.")]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }
    }
}

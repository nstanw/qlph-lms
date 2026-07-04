using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using Abp.Application.Services;
using Abp.UI;

namespace PKS.TestCrud
{
    public class TestItemDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
    }

    public class CreateTestItemInput
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
    }

    public class UpdateTestItemInput
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
    }

    public class TestCrudAppService : ApplicationService, IApplicationService
    {
        private static readonly ConcurrentDictionary<int, TestItemDto> Items = new ConcurrentDictionary<int, TestItemDto>();
        private static int _nextId = 1;

        static TestCrudAppService()
        {
            // Seed initial data
            Items.TryAdd(1, new TestItemDto { Id = 1, Name = "Sản phẩm thử nghiệm A", Description = "Mô tả sản phẩm A", Price = 100000 });
            Items.TryAdd(2, new TestItemDto { Id = 2, Name = "Sản phẩm thử nghiệm B", Description = "Mô tả sản phẩm B", Price = 250000 });
            _nextId = 3;
        }

        public List<TestItemDto> GetAll()
        {
            return Items.Values.ToList();
        }

        public TestItemDto Get(int id)
        {
            if (!Items.TryGetValue(id, out var item))
            {
                throw new UserFriendlyException("Không tìm thấy sản phẩm");
            }
            return item;
        }

        public TestItemDto Create(CreateTestItemInput input)
        {
            if (string.IsNullOrEmpty(input.Name))
            {
                throw new UserFriendlyException("Tên không được để trống");
            }

            var id = System.Threading.Interlocked.Increment(ref _nextId) - 1;
            var item = new TestItemDto
            {
                Id = id,
                Name = input.Name,
                Description = input.Description,
                Price = input.Price
            };

            Items.TryAdd(id, item);
            return item;
        }

        public TestItemDto Update(UpdateTestItemInput input)
        {
            if (!Items.TryGetValue(input.Id, out var item))
            {
                throw new UserFriendlyException("Không tìm thấy sản phẩm");
            }

            item.Name = input.Name;
            item.Description = input.Description;
            item.Price = input.Price;

            return item;
        }

        public void Delete(int id)
        {
            if (!Items.TryRemove(id, out _))
            {
                throw new UserFriendlyException("Không tìm thấy sản phẩm");
            }
        }
    }
}

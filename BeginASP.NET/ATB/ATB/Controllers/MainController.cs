using Microsoft.AspNetCore.Mvc;
using WebATB.Models.Users;

namespace ATB.Controllers;

public class MainController : Controller
{
    public IActionResult Index()
    {
        List<UserItemModel> model = new List<UserItemModel>();
        model.Add(new UserItemModel
        {
            Id = 1,
            Name = "Саша Підкабучник",
            Phone = "+38(067)52676767"
        });

        model.Add(new UserItemModel
        {
            Id = 2,
            Name = "Сашrа Чіназес",
            Phone = "+38(067)52676752"
        });

        model.Add(new UserItemModel
        {
            Id = 3,
            Name = "Байрактарус Бандера",
            Phone = "+38(052)67675252"
        });

        return View();
    }
}

using API.DTOs;
using API.Interfaces;
using System.Runtime.CompilerServices;
using API.Entities;

namespace API.Extensions
{
    public static class AppUserExtensions
    {
        public static UserDto toDto(this AppUser user, ITokenService tokenService)
        {
            return new UserDto
            {
                Id = user.Id,
                DisplayName = user.DisplayName,
                Token = tokenService.createToken(user),
                Email = user.Email
            };
        }
    }
}

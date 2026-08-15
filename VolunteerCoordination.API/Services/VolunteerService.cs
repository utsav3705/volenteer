using Microsoft.EntityFrameworkCore;
using VolunteerCoordination.API.Data;
using VolunteerCoordination.API.DTOs;
using VolunteerCoordination.API.Models;

namespace VolunteerCoordination.API.Services
{
    public class VolunteerService
    {
        private readonly AppDbContext _db;
        public VolunteerService(AppDbContext db) => _db = db;

        public async Task<List<VolunteerDto>> GetAll()
        {
            return await _db.Volunteers.Select(v => new VolunteerDto
            {
                VolunteerID = v.VolunteerID,
                Name = v.Name,
                Email = v.Email,
                Phone = v.Phone,
                Skills = v.Skills,
                UserID = v.UserID
            }).ToListAsync();
        }

        public async Task<VolunteerDto?> GetById(int id)
        {
            var v = await _db.Volunteers.FindAsync(id);
            if (v == null) return null;
            return new VolunteerDto { VolunteerID = v.VolunteerID, Name = v.Name, Email = v.Email, Phone = v.Phone, Skills = v.Skills, UserID = v.UserID };
        }

        public async Task<VolunteerDto?> GetByUserId(int userId)
        {
            var v = await _db.Volunteers.FirstOrDefaultAsync(x => x.UserID == userId);
            if (v == null) return null;
            return new VolunteerDto { VolunteerID = v.VolunteerID, Name = v.Name, Email = v.Email, Phone = v.Phone, Skills = v.Skills, UserID = v.UserID };
        }

        public async Task<VolunteerDto> Create(CreateVolunteerDto dto)
        {
            var v = new Volunteer { Name = dto.Name, Email = dto.Email, Phone = dto.Phone, Skills = dto.Skills };
            _db.Volunteers.Add(v);
            await _db.SaveChangesAsync();
            return new VolunteerDto { VolunteerID = v.VolunteerID, Name = v.Name, Email = v.Email, Phone = v.Phone, Skills = v.Skills };
        }

        public async Task<VolunteerDto?> Update(int id, CreateVolunteerDto dto)
        {
            var v = await _db.Volunteers.FindAsync(id);
            if (v == null) return null;
            v.Name = dto.Name;
            v.Email = dto.Email;
            v.Phone = dto.Phone;
            v.Skills = dto.Skills;
            await _db.SaveChangesAsync();
            return new VolunteerDto { VolunteerID = v.VolunteerID, Name = v.Name, Email = v.Email, Phone = v.Phone, Skills = v.Skills, UserID = v.UserID };
        }

        public async Task<bool> Delete(int id)
        {
            var v = await _db.Volunteers.FindAsync(id);
            if (v == null) return false;
            _db.Volunteers.Remove(v);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}

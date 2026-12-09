from django.contrib import admin
from .models import Doctors, Appointment, ClinicNews, ClinicAlbum

from django.contrib.auth import get_user_model
from django.contrib.auth.admin import UserAdmin

User = get_user_model()

class DoctorAppointmentInline(admin.TabularInline):
    model = Appointment
    extra = 0

    fields = (
        'user',
        'time_for_booking',
        'reason_for_booking',
        'status_for_booking',
        'user_rating',
    )

    readonly_fields = fields
    can_delete = False


@admin.register(Doctors)
class DoctorsAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'doctor_name',
        'doctor_age',
        'doctor_gender',
        'doctor_profession',
    )

    search_fields = ('doctor_name', 'doctor_profession')

    inlines = [DoctorAppointmentInline]


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'user',
        'user_doctor',
        'time_for_booking',
        'status_for_booking',
        'user_rating',
    )

    list_filter = ('status_for_booking', 'time_for_booking')

    search_fields = (
        'user__username',
        'user_doctor__doctor_name',
        'reason_for_booking',
    )

    date_hierarchy = 'time_for_booking'


@admin.register(ClinicNews)
class ClinicNewsAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'news_title',
        'publication_date',
    )

    search_fields = ('news_title', 'news_description')
    list_filter = ('publication_date',)


@admin.register(ClinicAlbum)
class ClinicAlbumAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'created_at')
    search_fields = ('title', 'description')
    list_filter = ('created_at',)




admin.site.unregister(User)


class AppointmentInline(admin.TabularInline):
    model = Appointment
    extra = 0
    fields = (
        'user_doctor',
        'time_for_booking',
        'reason_for_booking',
        'status_for_booking',
        'user_rating',
    )
    readonly_fields = fields
    can_delete = False

@admin.register(User)
class PatientsAdmin(UserAdmin):
    list_display = (
        'id',
        'username',
        'email',
        'is_active',
        'is_staff',
        'date_joined',
    )

    search_fields = ('username', 'email')
    list_filter = ('is_active', 'is_staff', 'is_superuser')

    inlines = [AppointmentInline]
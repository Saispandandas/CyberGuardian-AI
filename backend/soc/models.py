from django.db import models


class Device(models.Model):
    OPERATING_SYSTEMS = [
        ("Windows", "Windows"),
        ("Linux", "Linux"),
        ("macOS", "macOS"),
        ("Other", "Other"),
    ]

    hostname = models.CharField(max_length=100)

    ip_address = models.GenericIPAddressField(unique=True)

    operating_system = models.CharField(
        max_length=20,
        choices=OPERATING_SYSTEMS
    )

    owner = models.CharField(
        max_length=100,
        blank=True
    )

    location = models.CharField(
        max_length=100,
        blank=True
    )

    last_seen = models.DateTimeField(auto_now=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.hostname
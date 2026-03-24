from django.db import models

class Product(models.Model):
    CATEGORY_CHOICES = [
        ('Mens Fashion', "Men's Fashion"),
        ('Womens Fashion', "Women's Fashion"),
        ('Accessories', 'Accessories'),
        ('New Arrivals', 'New Arrivals'),
    ]

    name        = models.CharField(max_length=200)
    price       = models.DecimalField(max_digits=10, decimal_places=2)
    category    = models.CharField(max_length=100, choices=CATEGORY_CHOICES)
    rating      = models.IntegerField(default=4)
    image       = models.URLField(max_length=500)
    description = models.TextField(blank=True)
    stock       = models.IntegerField(default=10)
    created_at  = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['-created_at']
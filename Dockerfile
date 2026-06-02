FROM php:8.2-apache

RUN ls -la /etc/apache2/mods-enabled/

COPY . /var/www/html/

CMD ["apache2ctl", "-M"]

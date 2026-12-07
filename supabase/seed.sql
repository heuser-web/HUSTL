-- Local/dev seed. Never run against production.
-- Launch campus: University of Nevada, Reno. Coordinates are approximate.

insert into public.campuses (slug, name, short_name, email_domains, timezone, fee_bps)
values ('unr', 'University of Nevada, Reno', 'UNR', array['unr.edu'], 'America/Los_Angeles', 800)
on conflict (slug) do nothing;

insert into public.campus_landmarks (campus_id, name, kind, lat, lng, is_meetup_spot, sort)
select c.id, l.name, l.kind, l.lat, l.lng, l.meetup, l.sort
from public.campuses c
cross join (
  values
    ('Joe Crowley Student Union', 'dining', 39.5455, -119.8166, true, 10),
    ('Knowledge Center (library)', 'academic', 39.5437, -119.8157, true, 20),
    ('The Quad', 'outdoor', 39.5420, -119.8155, true, 30),
    ('E.L. Wiegand Fitness Center', 'athletic', 39.5470, -119.8184, true, 40),
    ('Lawlor Events Center', 'athletic', 39.5503, -119.8178, true, 50),
    ('Pennington Student Achievement Center', 'academic', 39.5435, -119.8148, true, 60),
    ('Argenta Hall', 'dorm', 39.5478, -119.8150, false, 70),
    ('Canada Hall', 'dorm', 39.5459, -119.8131, false, 80),
    ('Nye Hall', 'dorm', 39.5485, -119.8137, false, 90),
    ('Peavine Hall', 'dorm', 39.5491, -119.8160, false, 100),
    ('Great Basin Hall', 'dorm', 39.5497, -119.8146, false, 110),
    ('Mackay Stadium', 'athletic', 39.5469, -119.8195, false, 120),
    ('Manzanita Lake', 'outdoor', 39.5431, -119.8181, false, 130)
) as l(name, kind, lat, lng, meetup, sort)
where c.slug = 'unr'
on conflict (campus_id, name) do nothing;

---
layout: default
title: Home
nav: home
eyebrow: Matthew Berens · Clemson University
heading: Working at the interface between environmental chemistry and engineering solutions for a changing world.
---

<div class="two-col" markdown="1">
<div markdown="1">

## About my research

Dr. Berens is part of the Department of Environmental Engineering and Earth Sciences at Clemson University.
His research explores how changing environmental conditions and land use influence the chemical and biological
processes that control nutrients and contaminants in soil and water. He combines field observations, 
laboratory experiments, and analytical chemistry to address challenges in environmental quality
and remediation.

Dr. Berens is also a licensed professional engineer in the state of North Carolina. Before arriving at Clemson in 2026,
he held postdoctoral positions at Oak Ridge National Laboratory and the Natural Resources Research Institute.




</div>
<div>
{% if site.data.photos.size > 0 %}
<div class="rotator" role="group" aria-roledescription="carousel" aria-label="Research photographs">
  <div class="rot-viewport">
    {% for photo in site.data.photos %}
    <figure class="rot-slide{% if forloop.first %} is-active{% endif %}"{% unless forloop.first %} aria-hidden="true"{% endunless %}>
      <img src="{{ photo.file | relative_url }}" alt="{{ photo.alt | escape }}">
      <figcaption>{{ photo.caption | escape }}</figcaption>
    </figure>
    {% endfor %}
  </div>
  {% if site.data.photos.size > 1 %}
  <div class="rot-controls">
    <button type="button" class="rot-prev" aria-label="Previous photo">&#8249;</button>
    <button type="button" class="rot-toggle" aria-label="Pause photo rotation">Pause</button>
    <button type="button" class="rot-next" aria-label="Next photo">&#8250;</button>
    <span class="rot-count" aria-hidden="true"></span>
  </div>
  {% endif %}
</div>
{% else %}
<div class="ph">Add your own research photos</div>
{% endif %}
</div>
</div>

<div class="full-width-section section-light" markdown="1">

## What I study

<div class="theme-grid" markdown="1">

<div class="theme-card" markdown="1">
### Radionuclides in streams and wetlands

How do radionuclides released from nuclear processing partition between soil 
and water, and how do changes in climate and hydrology affect their mobility?

[Read more]({{ '/research/#wradionuclides' | relative_url }})
</div>

<div class="theme-card" markdown="1">
### Waste and runoff management

How can we apply principles of biogeochemistry to develop better strategies 
for managing solid waste, wastewater, and stormwater runoff?

[Read more]({{ '/research/#runoff' | relative_url }})
</div>

<div class="theme-card" markdown="1">
### Coastal wetlands

How do sea level rise, land development, and intensifying weather patterns 
alter biogeochemical cycles in coastal wetlands?

[Read more]({{ '/research/#coastal' | relative_url }})
</div>

<div class="theme-card" markdown="1">

### Non-perennial streams

What happens to water and soil chemistry when streams stop flowing?

[Read more]({{ '/research/#streams' | relative_url }})

</div>


</div>
</div>

<div class="updates-grid" markdown="1">

<div class="updates-column" markdown="1">


## Recent publications

- **Berens, M.J.**, Wood, A., Kolka, R., and Chun, C.L. (2026).
  Activated carbon reshapes the relationship between mercury methylation
  and sulfate reduction in a sediment bioelectrochemical treatment system.
  *ACS ES&T Water*, 6(10), 6555–6564.
  [DOI](https://doi.org/10.1021/acsestwater.6c00710){: .doi }

- **Berens, M.J.**, Schwaner, G.W., and Herndon, E.M. (2026).
  Carbon and nutrient mobilization across inundation gradients in an
  emerging freshwater delta. *Environmental Science: Processes & Impacts*,
  28, 1653–1666.
  [DOI](https://doi.org/10.1039/D6EM00129G){: .doi }

- Herndon, E.M., **Berens, M.J.**, Pilla, R.M., and Schwaner, G.W. (2025).
  Temporal patterns in soil redox potential vary across a freshwater
  coastal delta. *Hydrological Processes*, 39(11), e70338.
  [DOI](https://doi.org/10.1002/hyp.70338){: .doi }

- Guimond, J., Grande, E., Michael, H., Pratt, D., Herndon, E.,
  Noyce, G., Ward, N., Forbrich, I., Regier, P., **Berens, M.J.**,
  and Arora, B. (2025). The hidden influence of terrestrial groundwater
  on salt marsh function and resilience. *Nature Water*, 3, 157–166.
  [DOI](https://doi.org/10.1038/s44221-024-00384-6){: .doi }

[See all publications](publications/)
</div>

<div class="updates-column" markdown="1">
## News



<div class="news-item" markdown="1">
### September 2026

**New publication in ACS ES&T Water**

Our new paper explores how carbon amendments affect sulfur and mercury
cycling in sediment bioelectrochemical treatment systems.
[Read the paper](https://doi.org/10.1021/acsestwater.6c00710)
</div>



<div class="news-item" markdown="1">
### June 2026

**Dr. Berens joins Clemson University**

Matthew joins Clemson as a Research Assistant Professor in
the Department of Environmental Engineering and Earth Sciences.
</div>


<div class="news-item" markdown="1">
### June 2026

**New publication in Environmental Science: Processes & Impacts**

Our new paper investigates carbon and nutrient mobilization across inundation gradients in an emerging freshwater delta.
[Read the paper](https://doi.org/10.1039/D6EM00129G)
</div>




</div>
</div>

<div class="full-width-section section-light" markdown="1">

<div class="callout" markdown="1">
## Interested in working together?

I welcome inquiries about research collaborations and shared questions in environmental chemistry and engineering.

[Get in touch](mailto:berens@clemson.edu){: .contact-button }
</div>

</div>

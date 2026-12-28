<template>
<section class="wrapper bg-gray pb-15">
    <div class="container pt-10 pt-md-14 text-center">
      <div class="row">
        <div class="col-xl-6 mx-auto">
          <h1 class="display-1 mb-4">Gewinnspiele</h1>
        </div>
        <!-- /column -->
      </div>
      <!-- /.row -->
    </div>
    <!-- /.container -->
  </section>

  <section class="wrapper bg-light angled upper-end lower-end">
    <div class="container pt-15 pt-md-17 pb-8 pb-md-12">
      <div class="row gx-lg-8 gx-xl-12 gy-10 align-items-center">
        <!--/column -->
        <div class="col-12">
          <img
            src="/assets/img/icons/lineal/megaphone.svg"
            class="icon-svg icon-svg-md mb-4"
            alt="photo"
          />
          <h2 class="display-4 mb-3">Aktuelle Online-Gewinnspiele</h2>

            <template v-if="gewinnspiele.length > 0 && gewinnspiele.some(item => item.laufend === true)">
              <div v-for="(item, index) in gewinnspiele">
                <template v-if="item.laufend === true">
                  <small>{{ item.start_am }} - {{ item.einsendeschluss }}</small>
                  <h3>{{ item.ausgabe_bezeichnung }}</h3>
                  <!-- <div class="accordion-wrapper mt-4" id="accordionSimpleExample">
                    <div class="card plain accordion-item">
                      <div class="card-header" id="headingSimpleOne">
                        <button
                          data-bs-toggle="collapse"
                          data-bs-target="#collapseSimpleOne"
                          aria-expanded="true"
                          aria-controls="collapseSimpleOne"
                        >
                          Technische Daten & Ausstattung
                        </button>
                      </div>
                      <div
                        id="collapseSimpleOne"
                        class="collapse show"
                        aria-labelledby="headingSimpleOne"
                        data-bs-parent="#accordionSimpleExample"
                      >
                        <div class="card-body">
                          <ul>
                                <li>Gewicht: ca. 120-180g (leicht und faltbar)</li>
                                <li>Kamera: Starre 720p- oder 1080p-Kamera</li>
                                <li>Flugzeit: ca. 7 bis 13 Minuten pro Akku</li>
                                <li>Steuerung: 2,4-GHz-Fernsteuerung und Live-Bild-Übertragung (FPV) über Smartphone-Apps (z.B. RC FPV, KY UFO oder HF UFO)</li>
                                <li>Besonderheiten: Eignet sich für 360-Grad-Flips, Headless-Modus und automatischer Start/Landung</li>
                            </ul>
                        </div>
                      </div>
                    </div>
                  </div> -->
                  <p :class="{ 'mb-5': gewinnspiele.length - 1 != index}">
                    <strong>Gewinnspielfrage:</strong> {{ item.loesungsfrage }}<br/>
                    <strong>Stichwort: </strong> {{ item.stichwort }}
                  </p>
                </template>
              </div>
            </template>

            <template v-else>
              <em>Aktuell keine Gewinnspiele verfügbar.</em>
            </template>
          <!--/.row -->
        </div>
        <!--/column -->
      </div>
      <!--/.row -->
    </div>
    <!-- /.container -->

    <!-- /.container -->
  </section>

  <section v-if="gewinnspiele.length > 0" class="wrapper bg-light wrapper-border">
    <div class="container pb-13 pb-md-15">
        <div class="row pt-10">
            <h2>Jetzt teilnehmen</h2>
            <GewinnspielFormular :gewinnspiele="gewinnspiele"></GewinnspielFormular>
        </div>
    </div>
</section>
</template>

<script setup>
import GewinnspielFormular from '@/components/forms/GewinnspielForm.vue';
import { getGewinnspiele } from '~/services/GewinnspielService';

const config = useRuntimeConfig()

const gewinnspiele = ref([])

onMounted(async () => {
   try {
    const res = await getGewinnspiele(config.public.publicationId)
    if (res) {
      gewinnspiele.value = res.gewinnspiele
      gewinnspiele.value.forEach(item => {
        const [y, m, d] = item.einsendeschluss.split("-")
        item.einsendeschluss = `${d}.${m}.${y}`

        const [y1, m2, d2] = item.start_am.split("-")
        item.start_am = `${d2}.${m2}.${y2}`
      })
    }
  } catch (error) {
    console.error('Aktuelle Gewinnspiele konnten nicht geladen werden.', error)
  }
})
</script>
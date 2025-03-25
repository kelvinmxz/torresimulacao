var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_LimitesMunicipais_1 = new ol.format.GeoJSON();
var features_LimitesMunicipais_1 = format_LimitesMunicipais_1.readFeatures(json_LimitesMunicipais_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitesMunicipais_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesMunicipais_1.addFeatures(features_LimitesMunicipais_1);
var lyr_LimitesMunicipais_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesMunicipais_1, 
                style: style_LimitesMunicipais_1,
                popuplayertitle: 'Limites Municipais',
                interactive: false,
                title: '<img src="styles/legend/LimitesMunicipais_1.png" /> Limites Municipais'
            });
var format_Cobertura_2 = new ol.format.GeoJSON();
var features_Cobertura_2 = format_Cobertura_2.readFeatures(json_Cobertura_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cobertura_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cobertura_2.addFeatures(features_Cobertura_2);
var lyr_Cobertura_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cobertura_2, 
                style: style_Cobertura_2,
                popuplayertitle: 'Cobertura',
                interactive: false,
    title: 'Cobertura<br />\
    <img src="styles/legend/Cobertura_2_0.png" /> 4G<br />\
    <img src="styles/legend/Cobertura_2_1.png" /> 5G<br />' });
var format_SitesPlanejados_3 = new ol.format.GeoJSON();
var features_SitesPlanejados_3 = format_SitesPlanejados_3.readFeatures(json_SitesPlanejados_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitesPlanejados_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitesPlanejados_3.addFeatures(features_SitesPlanejados_3);
var lyr_SitesPlanejados_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitesPlanejados_3, 
                style: style_SitesPlanejados_3,
                popuplayertitle: 'Sites Planejados',
                interactive: true,
                title: '<img src="styles/legend/SitesPlanejados_3.png" /> Sites Planejados'
            });
var format_SitesAtivos_4 = new ol.format.GeoJSON();
var features_SitesAtivos_4 = format_SitesAtivos_4.readFeatures(json_SitesAtivos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitesAtivos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitesAtivos_4.addFeatures(features_SitesAtivos_4);
var lyr_SitesAtivos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitesAtivos_4, 
                style: style_SitesAtivos_4,
                popuplayertitle: 'Sites Ativos',
                interactive: true,
                title: '<img src="styles/legend/SitesAtivos_4.png" /> Sites Ativos'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_LimitesMunicipais_1.setVisible(true);lyr_Cobertura_2.setVisible(true);lyr_SitesPlanejados_3.setVisible(true);lyr_SitesAtivos_4.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_LimitesMunicipais_1,lyr_Cobertura_2,lyr_SitesPlanejados_3,lyr_SitesAtivos_4];
lyr_LimitesMunicipais_1.set('fieldAliases', {'fid': 'fid', 'Cidade': 'Cidade', });
lyr_Cobertura_2.set('fieldAliases', {'fid': 'fid', 'layer': 'Tecnologia', });
lyr_SitesPlanejados_3.set('fieldAliases', {'Site ID': 'Site ID', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'field_4': 'field_4', 'field_5': 'field_5', 'field_6': 'field_6', 'field_7': 'field_7', 'field_8': 'field_8', });
lyr_SitesAtivos_4.set('fieldAliases', {'Site ID': 'Site ID', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Ativo logicamente': 'Ativo logicamente', });
lyr_LimitesMunicipais_1.set('fieldImages', {'fid': 'TextEdit', 'Cidade': 'TextEdit', });
lyr_Cobertura_2.set('fieldImages', {'fid': '', 'layer': 'TextEdit', });
lyr_SitesPlanejados_3.set('fieldImages', {'Site ID': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'field_4': '', 'field_5': '', 'field_6': '', 'field_7': '', 'field_8': '', });
lyr_SitesAtivos_4.set('fieldImages', {'Site ID': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Ativo logicamente': '', });
lyr_LimitesMunicipais_1.set('fieldLabels', {'fid': 'hidden field', 'Cidade': 'hidden field', });
lyr_Cobertura_2.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - always visible', });
lyr_SitesPlanejados_3.set('fieldLabels', {'Site ID': 'inline label - always visible', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'field_4': 'no label', 'field_5': 'no label', 'field_6': 'no label', 'field_7': 'no label', 'field_8': 'no label', });
lyr_SitesAtivos_4.set('fieldLabels', {'Site ID': 'inline label - always visible', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Ativo logicamente': 'inline label - always visible', });
lyr_SitesAtivos_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
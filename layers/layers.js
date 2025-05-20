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

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LimitesMunicipais_2 = new ol.format.GeoJSON();
var features_LimitesMunicipais_2 = format_LimitesMunicipais_2.readFeatures(json_LimitesMunicipais_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitesMunicipais_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesMunicipais_2.addFeatures(features_LimitesMunicipais_2);
var lyr_LimitesMunicipais_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesMunicipais_2, 
                style: style_LimitesMunicipais_2,
                popuplayertitle: 'Limites Municipais',
                interactive: false,
                title: '<img src="styles/legend/LimitesMunicipais_2.png" /> Limites Municipais'
            });
var format_Cobertura4G_3 = new ol.format.GeoJSON();
var features_Cobertura4G_3 = format_Cobertura4G_3.readFeatures(json_Cobertura4G_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cobertura4G_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cobertura4G_3.addFeatures(features_Cobertura4G_3);
var lyr_Cobertura4G_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cobertura4G_3, 
                style: style_Cobertura4G_3,
                popuplayertitle: 'Cobertura 4G',
                interactive: true,
                title: '<img src="styles/legend/Cobertura4G_3.png" /> Cobertura 4G'
            });
var format_Cobertura5G_4 = new ol.format.GeoJSON();
var features_Cobertura5G_4 = format_Cobertura5G_4.readFeatures(json_Cobertura5G_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cobertura5G_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cobertura5G_4.addFeatures(features_Cobertura5G_4);
var lyr_Cobertura5G_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cobertura5G_4, 
                style: style_Cobertura5G_4,
                popuplayertitle: 'Cobertura 5G',
                interactive: true,
                title: '<img src="styles/legend/Cobertura5G_4.png" /> Cobertura 5G'
            });
var format_SitesPlanejados_5 = new ol.format.GeoJSON();
var features_SitesPlanejados_5 = format_SitesPlanejados_5.readFeatures(json_SitesPlanejados_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitesPlanejados_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitesPlanejados_5.addFeatures(features_SitesPlanejados_5);
var lyr_SitesPlanejados_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitesPlanejados_5, 
                style: style_SitesPlanejados_5,
                popuplayertitle: 'Sites Planejados',
                interactive: true,
                title: '<img src="styles/legend/SitesPlanejados_5.png" /> Sites Planejados'
            });
var format_SitesAtivos_6 = new ol.format.GeoJSON();
var features_SitesAtivos_6 = format_SitesAtivos_6.readFeatures(json_SitesAtivos_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitesAtivos_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitesAtivos_6.addFeatures(features_SitesAtivos_6);
var lyr_SitesAtivos_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitesAtivos_6, 
                style: style_SitesAtivos_6,
                popuplayertitle: 'Sites Ativos',
                interactive: true,
                title: '<img src="styles/legend/SitesAtivos_6.png" /> Sites Ativos'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_LimitesMunicipais_2.setVisible(true);lyr_Cobertura4G_3.setVisible(true);lyr_Cobertura5G_4.setVisible(true);lyr_SitesPlanejados_5.setVisible(true);lyr_SitesAtivos_6.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleSatellite_1,lyr_LimitesMunicipais_2,lyr_Cobertura4G_3,lyr_Cobertura5G_4,lyr_SitesPlanejados_5,lyr_SitesAtivos_6];
lyr_LimitesMunicipais_2.set('fieldAliases', {'fid': 'fid', 'Cidade': 'Cidade', });
lyr_Cobertura4G_3.set('fieldAliases', {'Lower_Bound': 'Lower_Bound', 'Upper_Bound': 'Upper_Bound', });
lyr_Cobertura5G_4.set('fieldAliases', {'Lower_Bound': 'Lower_Bound', 'Upper_Bound': 'Upper_Bound', });
lyr_SitesPlanejados_5.set('fieldAliases', {'Site ID': 'Site ID', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_SitesAtivos_6.set('fieldAliases', {'Site ID': 'Site ID', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Ativo logicamente': 'Ativo logicamente', });
lyr_LimitesMunicipais_2.set('fieldImages', {'fid': 'TextEdit', 'Cidade': 'TextEdit', });
lyr_Cobertura4G_3.set('fieldImages', {'Lower_Bound': 'TextEdit', 'Upper_Bound': 'TextEdit', });
lyr_Cobertura5G_4.set('fieldImages', {'Lower_Bound': 'TextEdit', 'Upper_Bound': 'TextEdit', });
lyr_SitesPlanejados_5.set('fieldImages', {'Site ID': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_SitesAtivos_6.set('fieldImages', {'Site ID': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Ativo logicamente': '', });
lyr_LimitesMunicipais_2.set('fieldLabels', {'fid': 'hidden field', 'Cidade': 'hidden field', });
lyr_Cobertura4G_3.set('fieldLabels', {'Lower_Bound': 'no label', 'Upper_Bound': 'no label', });
lyr_Cobertura5G_4.set('fieldLabels', {'Lower_Bound': 'no label', 'Upper_Bound': 'no label', });
lyr_SitesPlanejados_5.set('fieldLabels', {'Site ID': 'no label', 'Latitude': 'header label - visible with data', 'Longitude': 'hidden field', });
lyr_SitesAtivos_6.set('fieldLabels', {'Site ID': 'inline label - always visible', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Ativo logicamente': 'inline label - always visible', });
lyr_SitesAtivos_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
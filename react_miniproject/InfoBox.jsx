import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"

export default function InfoBox({info}) {
    const image_url = "https://img.freepik.com/free-photo/sky-with-cloud_1204-46.jpg?semt=ais_hybrid&w=740&q=80"

    return (
        <>
            <div className="infobox">
                <Card sx={{ maxWidth: 345 }} elevation={12}>
                    <CardMedia
                        component="img"
                        alt="green iguana"
                        height="140"
                        image={image_url}
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" component="div">
                            <div><p>Temperature = {info.temp}&deg;C</p> </div>
                            <div><p>Maximum Temperature = {info.tempMax}&deg;</p> </div>
                            <div><p>Minimum Temperature = {info.tempMin}&deg; </p></div>
                            <div><p>Humidity = {info.humidity}%</p> </div>
                            <div><p>The weather can be described as <u><b><i>{info.weather}</i></b></u> and Feels like {info.feelsLike}&deg;C</p></div>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
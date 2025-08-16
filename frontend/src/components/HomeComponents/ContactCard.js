import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import MailIcon from '@mui/icons-material/Mail';
import TextsmsIcon from '@mui/icons-material/Textsms';

const ContactCard = ({ name, title, email }) => {
  const handleEmailClick = () => {
    window.location.href = `mailto:${email}`;
  };
  const handleChatClick = () => {
    window.location.href = `/login`;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">{name}</Typography>
        <Typography variant="subtitle1" color="text.secondary" >{title}</Typography>
        <Button className="flex-1" variant="outline" startIcon={<MailIcon />} onClick={handleEmailClick}>{email}</Button>
        <Button className="flex-1 bg-accent hover:bg-accent/90" variant="outline" startIcon={<TextsmsIcon />} onClick={handleChatClick}>Chat</Button>
      </CardContent>
    </Card>
  );
};

export default ContactCard;
 Employees ( Employee_ID [PK],Employee_Name ,Office_Number[FK] ) 
 offices ( Office_Number[PK],Location[PK],  Manager_ID [FK])
 property  (Property_ID [PK], Address,City,State,Zip_Code,Owner_ID[FK], Office_Number[FK])
 owners   (Owner_ID  [PK],Owner_Name)
 property_owners(Owner_ID[FK],Property_ID[FK],Percent_Owned)

//-------------------------------------------------------------------

 musician (musician_ID [PK],Name_musician,street,city,phone)
 instrument (musical_key ,Name_instrument [PK])
       musician_instrument (musician_ID [FK]  ,Name_instrument [FK] )
 song (title_song [PK], author ,[FK]=(title_album,album_identifier))

        musician_Song(musician_ID [FK],title_song [FK])
 album ([PK]=(title_album,album_identifier) ,copyright_date,musician_ID[FK])

#include<stdio.h>
#include<conio.h>
void main()
{
int a[5][5],path[5][5],st=1,stp,ed=5,edp,i,j,p,t[5],min,index;
printf("enter the cost matrix:\n"); /*reading the cost matrix*/
for(i=1;i<=5;i++)
for(j=1;j<=5;j++)
scanf("%d",&a[i][j]);
printf("enter number of paths:\n"); /*reading the no.of paths*/
scanf("%d",&p);
printf("enter the possible paths:\n"); /*reading the possible paths*/
for(i=1;i<=p;i++)
for(j=1;j<=5;j++)
scanf("%d",&path[i][j]);
for(i=1;i<=p;i++)
{
t[i]=0;
stp=st;
for(j=1;j<=5;j++)
{
ed=path[i][j+1];
t[i]=t[i]+path[stp][edp]; /*calculating the distance*/
if(edp==ed) /*checking if already transformed*/
break;
else
stp=edp;
}
}
min=t[st];
index=st;
for(i=1;i<=p;i++) /*finding the minimum distance path*/
{
if(min>t[i])
{
min=t[i];
index=i;
}
}
printf("\n minimum cost %d",min);
printf("\n minimum cost path:");
for(i=1;i<=p;i++)
{
printf("-->%d",path[index][i]); /*displaying minimum cost path*/
if(path[index][i] == ed)
break;
}
getch();
}
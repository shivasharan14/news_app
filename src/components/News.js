import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';



export class News extends Component {

  static defaultProps={
    country:"us",
    pageSize:17,
    category:"general",

  }

  static propTypes ={
    country:PropTypes.string,
    pageSize:PropTypes.number,
    category: PropTypes.string,



  }
     
    constructor(props) {
        super();
        console.log("hello I am a constructor ");
        this.state = {
           articles:[],
           loading:false,
           page:1,
           totalResults:0
        }
      //  document.title= `${this.capitalizeFirstLetter(this.props.category)}-NewsHeadlines `
    }
    handleNextClick=async()=>{
      console.log("next");
      if(this.state.page+1 > Math.ceil(this.state.totalResults/20)){

      }
      else{
        
      let url=`https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=7dea3701d95f4b4ba5dc233134505581&page=${this.state.page+1}&pageSize=${this.props.pageSize}`;
    let data= await fetch(url);
    this.setState({loading:true});
    let parseData = await data.json()
    console.log(parseData);

      this.setState({
        page:this.state.page+1,
        articles:parseData.articles,
        loading : false
      })

      }

      


    }
    handlePreviousClick= async()=>{
      console.log("Previous")

          let url=`https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=7dea3701d95f4b4ba5dc233134505581&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
    let data= await fetch(url);
    this.setState({loading:true});
    let parseData = await data.json()
    console.log(parseData);

      this.setState({
        page:this.state.page-1,
        articles:parseData.articles,
        loading:false

      })
    }
    
     fetchMoreData = async () => {
  this.setState({ page: this.state.page + 1 });

  const url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=$7dea3701d95f4b4ba5dc233134505581&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;

  this.setState({ loading: true });

  let data = await fetch(url);
  let parseData = await data.json();
  console.log(parseData);

  this.setState({
    articles: this.state.articles.concat(parseData.articles),
    totalResults: parseData.totalResults,
    loading: false
  });
};




   async componentDidMount(){
    this.props.setProgress(10);
    let url=`https://newsapi.org/v2/top-headlines?category=${this.props.category}&category=${this.props.category}&apiKey=7dea3701d95f4b4ba5dc233134505581&page==${this.state.page + 1}&pageSize=${this.props.pageSize}`
    let data= await fetch(url);
    this.setState({loading:true});
    this.props.setProgress(40);
    let parseData = await data.json()
    console.log(parseData);
    this.setState({articles:parseData.articles,totalArticles:parseData.totalResults,loading:false})
    this.props.setProgress(100);
    }

  render() {
    return (
      <>
        <h2>News -Top bullet Headlines</h2>
       { this.state.loading && <Spinner/>}
        
       

       

        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner/>}
        >
       <div className='container'>
        <div className="row">
          {this.state.articles.map((element) => {
          return    <div className="col-md-4" key={element.url}>
                <NewsItem  title={element.title?element.title : " "} description={element.description?element.description :""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/> 
                 </div>
        })}
        

       </div>
        </div>
        </InfiniteScroll>

        
      </>
    )
  }
}

export default News
